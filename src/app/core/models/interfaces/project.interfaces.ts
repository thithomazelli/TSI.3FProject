import {
  AccessType,
  Level,
  MarketStatus,
  PhaseStatus,
  ProjectStage,
  ProjectStatus,
  TaskStatus,
} from '../enums/project.enums';

export interface Project {
  id: string;
  brand: string;
  name: string;
  status: ProjectStatus;
  referenceMonth: string;
  startDate: string;
  durationMonths: number;
  accessType: AccessType;
  currentStage: ProjectStage;
  progressOverride: number | null;
  accountsTarget: number;
  accountsCreated: number;
  accountsActive: number;
  membersActive: number;
  membersCapacity: number;
  communityType: AccessType;
  marketStatus: MarketStatus;
  liquidity: Level;
  volatility: Level;
  performanceBars: number[];
  mottos: string[];
}

export interface ProjectItem {
  id: string;
  projectId: string;
}

export interface SortableItem extends ProjectItem {
  sortOrder: number;
}

export interface PlanningTask extends SortableItem {
  title: string;
  stage: ProjectStage;
  dueDate: string;
  status: TaskStatus;
  isHighlighted: boolean;
}

export interface TimelinePhase extends SortableItem {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: PhaseStatus;
}

export interface DiscordMessage extends ProjectItem {
  content: string;
  sentAt: string;
}

export interface PerformanceMetric extends SortableItem {
  label: string;
  percentage: number;
}

export interface ProjectFile extends SortableItem {
  name: string;
  sizeBytes: number;
  url: string | null;
}

export interface DashboardSnapshot {
  project: Project;
  tasks: PlanningTask[];
  phases: TimelinePhase[];
  messages: DiscordMessage[];
  metrics: PerformanceMetric[];
  files: ProjectFile[];
}
