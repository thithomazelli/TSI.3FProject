import {
  DiscordMessage,
  PerformanceMetric,
  PlanningTask,
  Project,
  ProjectFile,
  ProjectItem,
  TimelinePhase,
} from '../models/interfaces/project.interfaces';

export type ProjectChanges = Partial<Omit<Project, 'id'>>;
export type ItemDraft<T extends ProjectItem> = Omit<T, 'id'>;
export type ItemChanges<T extends ProjectItem> = Partial<Omit<T, 'id' | 'projectId'>>;

export abstract class ProjectRepository {
  abstract getCurrent(): Promise<Project>;
  abstract update(id: string, changes: ProjectChanges): Promise<void>;
}

export abstract class ProjectItemRepository<T extends ProjectItem> {
  abstract list(projectId: string): Promise<T[]>;
  abstract create(draft: ItemDraft<T>): Promise<void>;
  abstract update(id: string, changes: ItemChanges<T>): Promise<void>;
  abstract delete(id: string): Promise<void>;
}

export abstract class PlanningTaskRepository extends ProjectItemRepository<PlanningTask> {}
export abstract class TimelinePhaseRepository extends ProjectItemRepository<TimelinePhase> {}
export abstract class DiscordMessageRepository extends ProjectItemRepository<DiscordMessage> {}
export abstract class PerformanceMetricRepository extends ProjectItemRepository<PerformanceMetric> {}
export abstract class ProjectFileRepository extends ProjectItemRepository<ProjectFile> {}
