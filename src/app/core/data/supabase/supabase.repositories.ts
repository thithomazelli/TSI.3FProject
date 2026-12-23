import { Injectable, Provider, inject } from '@angular/core';
import {
  DiscordMessage,
  PerformanceMetric,
  PlanningTask,
  Project,
  ProjectFile,
  ProjectItem,
  TimelinePhase,
} from '../../models/interfaces/project.interfaces';
import {
  DiscordMessageRepository,
  ItemChanges,
  ItemDraft,
  PerformanceMetricRepository,
  PlanningTaskRepository,
  ProjectChanges,
  ProjectFileRepository,
  ProjectItemRepository,
  ProjectRepository,
  TimelinePhaseRepository,
} from '../../repositories/project.repositories';
import { fromRow, toRow } from './case-mapper';
import { SupabaseClientService } from './supabase-client.service';

const PROJECTS_TABLE = 'projects';

@Injectable()
export class SupabaseProjectRepository extends ProjectRepository {
  private readonly supabase = inject(SupabaseClientService);

  override async getCurrent(): Promise<Project> {
    const { data, error } = await this.supabase.client
      .from(PROJECTS_TABLE)
      .select('*')
      .order('created_at')
      .limit(1)
      .single();
    if (error) throw error;
    return fromRow<Project>(data);
  }

  override async update(id: string, changes: ProjectChanges): Promise<void> {
    const { error } = await this.supabase.client
      .from(PROJECTS_TABLE)
      .update(toRow(changes))
      .eq('id', id)
      .select('id')
      .single();
    if (error) throw error;
  }
}

abstract class SupabaseItemRepository<T extends ProjectItem> implements ProjectItemRepository<T> {
  private readonly supabase = inject(SupabaseClientService);
  protected abstract readonly table: string;
  protected readonly orderColumn: string = 'sort_order';
  protected readonly ascending: boolean = true;

  async list(projectId: string): Promise<T[]> {
    const { data, error } = await this.supabase.client
      .from(this.table)
      .select('*')
      .eq('project_id', projectId)
      .order(this.orderColumn, { ascending: this.ascending })
      .order('created_at');
    if (error) throw error;
    return data.map((row) => fromRow<T>(row));
  }

  async create(draft: ItemDraft<T>): Promise<void> {
    const { error } = await this.supabase.client.from(this.table).insert(toRow(draft));
    if (error) throw error;
  }

  async update(id: string, changes: ItemChanges<T>): Promise<void> {
    const { error } = await this.supabase.client
      .from(this.table)
      .update(toRow(changes))
      .eq('id', id)
      .select('id')
      .single();
    if (error) throw error;
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.client.from(this.table).delete().eq('id', id);
    if (error) throw error;
  }
}

@Injectable()
export class SupabasePlanningTaskRepository extends SupabaseItemRepository<PlanningTask> {
  protected readonly table = 'planning_tasks';
}

@Injectable()
export class SupabaseTimelinePhaseRepository extends SupabaseItemRepository<TimelinePhase> {
  protected readonly table = 'timeline_phases';
}

@Injectable()
export class SupabaseDiscordMessageRepository extends SupabaseItemRepository<DiscordMessage> {
  protected readonly table = 'discord_messages';
  protected override readonly orderColumn = 'sent_at';
  protected override readonly ascending = false;
}

@Injectable()
export class SupabasePerformanceMetricRepository extends SupabaseItemRepository<PerformanceMetric> {
  protected readonly table = 'performance_metrics';
}

@Injectable()
export class SupabaseProjectFileRepository extends SupabaseItemRepository<ProjectFile> {
  protected readonly table = 'project_files';
}

export const provideSupabaseRepositories = (): Provider[] => [
  { provide: ProjectRepository, useClass: SupabaseProjectRepository },
  { provide: PlanningTaskRepository, useClass: SupabasePlanningTaskRepository },
  { provide: TimelinePhaseRepository, useClass: SupabaseTimelinePhaseRepository },
  { provide: DiscordMessageRepository, useClass: SupabaseDiscordMessageRepository },
  { provide: PerformanceMetricRepository, useClass: SupabasePerformanceMetricRepository },
  { provide: ProjectFileRepository, useClass: SupabaseProjectFileRepository },
];
