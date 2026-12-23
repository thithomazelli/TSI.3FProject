do $$
declare
  project uuid;
begin
  if exists (select 1 from public.projects) then
    raise notice 'Seed ignored: a project already exists';
    return;
  end if;

  insert into public.projects (
    brand, name, status, reference_month, start_date, duration_months, access_type,
    current_stage, progress_override, accounts_target, accounts_created, accounts_active,
    members_active, members_capacity, community_type, market_status, liquidity, volatility,
    performance_bars, mottos
  ) values (
    'UNDER É VIDA', 'PROJETO 3F', 'IN_PROGRESS', '2027-01-01', '2027-01-15', 3, 'CLOSED',
    'ANALYSIS', 45, 15, 0, 0,
    28, 50, 'CLOSED', 'LIVE', 'HIGH', 'MEDIUM',
    '{31,45,57,71,86,100}', '{DISCIPLINA,EVOLUÇÃO}'
  )
  returning id into project;

  insert into public.planning_tasks (project_id, title, due_date, status, is_highlighted, sort_order) values
    (project, 'Quantidade de alunos definida', '2026-12-14', 'DONE', false, 0),
    (project, 'Data de início do projeto', '2026-12-14', 'DONE', false, 1),
    (project, 'Estrutura do projeto', '2026-12-14', 'DONE', false, 2),
    (project, 'Definição processo de criação de contas Betfair (detalhamento)', '2026-12-17', 'NOT_STARTED', false, 3),
    (project, 'Reunião pendente (conta Discord, agenda e estruturação)', '2026-12-17', 'PENDING', true, 4),
    (project, 'Ajustes finos', '2026-12-20', 'PENDING', false, 5);

  insert into public.timeline_phases (project_id, name, description, start_date, end_date, status, sort_order) values
    (project, 'Fase 1', 'Planejamento', '2027-01-01', '2027-01-07', 'DONE', 0),
    (project, 'Fase 2', 'Estratégia', '2027-01-08', '2027-01-14', 'DONE', 1),
    (project, 'Fase 3', 'Execução', '2027-01-15', '2027-01-21', 'CURRENT', 2),
    (project, 'Fase 4', 'Escala', '2027-01-22', '2027-01-31', 'UPCOMING', 3);

  insert into public.discord_messages (project_id, content, sent_at) values
    (project, 'Novo membro entrou no grupo!', '2026-12-16 14:28-03'),
    (project, 'Material da semana disponível.', '2026-12-16 12:41-03'),
    (project, 'Reunião agendada – 17/12/2026.', '2026-12-16 10:17-03');

  insert into public.performance_metrics (project_id, label, percentage, sort_order) values
    (project, 'Acerto', 72, 0),
    (project, 'Estudo', 18, 1),
    (project, 'Gestão', 7, 2),
    (project, 'Outros', 3, 3);

  insert into public.project_files (project_id, name, size_bytes, url, sort_order) values
    (project, 'ESTRATEGIA_3F.PDF', 13002342, null, 0),
    (project, 'PLANILHAS.XLSX', 7130317, null, 1),
    (project, 'NOTAS.PDF', 2202010, null, 2);
end;
$$;
