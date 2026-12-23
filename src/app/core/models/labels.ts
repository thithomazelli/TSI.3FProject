import {
  AccessType,
  Level,
  MarketStatus,
  PhaseStatus,
  ProjectStage,
  ProjectStatus,
  TaskStatus,
} from './enums/project.enums';

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  [ProjectStatus.Planned]: 'Planejado',
  [ProjectStatus.InProgress]: 'Em andamento',
  [ProjectStatus.Paused]: 'Pausado',
  [ProjectStatus.Completed]: 'Concluído',
};

export const PROJECT_ACCESS_LABELS: Record<AccessType, string> = {
  [AccessType.Closed]: 'Projeto fechado',
  [AccessType.Open]: 'Projeto aberto',
};

export const COMMUNITY_LABELS: Record<AccessType, string> = {
  [AccessType.Closed]: 'Comunidade fechada',
  [AccessType.Open]: 'Comunidade aberta',
};

export const STAGE_LABELS: Record<ProjectStage, string> = {
  [ProjectStage.Strategy]: 'Estratégia',
  [ProjectStage.Analysis]: 'Análise',
  [ProjectStage.Execution]: 'Execução',
};

export const MARKET_LABELS: Record<MarketStatus, string> = {
  [MarketStatus.Live]: 'Ao vivo',
  [MarketStatus.Closed]: 'Fechado',
};

export const LEVEL_LABELS: Record<Level, string> = {
  [Level.High]: 'Alta',
  [Level.Medium]: 'Média',
  [Level.Low]: 'Baixa',
};

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  [TaskStatus.Done]: 'Concluída',
  [TaskStatus.Pending]: 'Pendente',
  [TaskStatus.NotStarted]: 'Não iniciada',
};

export const PHASE_STATUS_LABELS: Record<PhaseStatus, string> = {
  [PhaseStatus.Done]: 'Concluída',
  [PhaseStatus.Current]: 'Atual',
  [PhaseStatus.Upcoming]: 'Futura',
};
