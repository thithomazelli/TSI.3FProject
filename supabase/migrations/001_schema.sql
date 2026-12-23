create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  brand text not null check (char_length(brand) between 1 and 40),
  name text not null check (char_length(name) between 1 and 40),
  status text not null default 'PLANNED'
    check (status in ('PLANNED', 'IN_PROGRESS', 'PAUSED', 'COMPLETED')),
  reference_month date not null,
  start_date date not null,
  duration_months integer not null check (duration_months between 1 and 60),
  access_type text not null default 'CLOSED' check (access_type in ('CLOSED', 'OPEN')),
  current_stage text not null default 'STRATEGY'
    check (current_stage in ('STRATEGY', 'ANALYSIS', 'EXECUTION')),
  progress_override integer check (progress_override between 0 and 100),
  accounts_target integer not null default 0 check (accounts_target between 0 and 100000),
  accounts_created integer not null default 0 check (accounts_created >= 0),
  accounts_active integer not null default 0 check (accounts_active >= 0),
  members_active integer not null default 0 check (members_active >= 0),
  members_capacity integer not null default 0 check (members_capacity between 0 and 1000000),
  community_type text not null default 'CLOSED' check (community_type in ('CLOSED', 'OPEN')),
  market_status text not null default 'LIVE' check (market_status in ('LIVE', 'CLOSED')),
  liquidity text not null default 'MEDIUM' check (liquidity in ('HIGH', 'MEDIUM', 'LOW')),
  volatility text not null default 'MEDIUM' check (volatility in ('HIGH', 'MEDIUM', 'LOW')),
  performance_bars numeric[] not null default '{0,0,0,0,0,0}'
    check (
      cardinality(performance_bars) = 6
      and 0 <= all (performance_bars)
      and 100 >= all (performance_bars)
    ),
  mottos text[] not null default '{}' check (cardinality(mottos) <= 4),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint accounts_consistent
    check (accounts_active <= accounts_created and accounts_created <= accounts_target),
  constraint members_consistent check (members_active <= members_capacity)
);

create table public.planning_tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  due_date date not null,
  status text not null default 'NOT_STARTED'
    check (status in ('DONE', 'PENDING', 'NOT_STARTED')),
  is_highlighted boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.timeline_phases (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  description text not null check (char_length(description) between 1 and 60),
  start_date date not null,
  end_date date not null,
  status text not null default 'UPCOMING' check (status in ('DONE', 'CURRENT', 'UPCOMING')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint phase_period_valid check (end_date >= start_date)
);

create table public.discord_messages (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  content text not null check (char_length(content) between 1 and 120),
  sent_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.performance_metrics (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  label text not null check (char_length(label) between 1 and 30),
  percentage numeric not null check (percentage between 0 and 100),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.project_files (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  size_bytes bigint not null check (size_bytes >= 0),
  url text check (url ~* '^https://' and char_length(url) <= 2000),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index planning_tasks_project_idx on public.planning_tasks (project_id, sort_order);
create index timeline_phases_project_idx on public.timeline_phases (project_id, sort_order);
create index discord_messages_project_idx on public.discord_messages (project_id, sent_at desc);
create index performance_metrics_project_idx on public.performance_metrics (project_id, sort_order);
create index project_files_project_idx on public.project_files (project_id, sort_order);

revoke all on public.projects from anon, authenticated;
grant select, update on public.projects to anon;
alter table public.projects enable row level security;
create policy poc_open_select on public.projects for select to anon using (true);
create policy poc_open_update on public.projects for update to anon using (true) with check (true);
create trigger projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();

do $$
declare
  child text;
begin
  foreach child in array array[
    'planning_tasks', 'timeline_phases', 'discord_messages', 'performance_metrics', 'project_files'
  ]
  loop
    execute format('revoke all on public.%I from anon, authenticated', child);
    execute format('grant select, insert, update, delete on public.%I to anon', child);
    execute format('alter table public.%I enable row level security', child);
    execute format(
      'create policy poc_open_all on public.%I for all to anon using (true) with check (true)', child
    );
    execute format(
      'create trigger %I before update on public.%I for each row execute function public.set_updated_at()',
      child || '_updated_at', child
    );
  end loop;
end;
$$;
