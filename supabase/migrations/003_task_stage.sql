alter table public.planning_tasks
  add column stage text not null default 'STRATEGY'
    check (stage in ('STRATEGY', 'ANALYSIS', 'EXECUTION'));

update public.planning_tasks
set stage = 'ANALYSIS'
where title in (
  'Definição processo de criação de contas Betfair (detalhamento)',
  'Reunião pendente (conta Discord, agenda e estruturação)'
);

update public.planning_tasks
set stage = 'EXECUTION'
where title = 'Ajustes finos';
