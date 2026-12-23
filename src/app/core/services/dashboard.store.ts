import { Injectable, computed, inject, signal } from '@angular/core';
import { DashboardSnapshot } from '../models/interfaces/project.interfaces';
import {
  DiscordMessageRepository,
  PerformanceMetricRepository,
  PlanningTaskRepository,
  ProjectFileRepository,
  ProjectRepository,
  TimelinePhaseRepository,
} from '../repositories/project.repositories';
import { LoggingService } from './logging.service';

@Injectable({ providedIn: 'root' })
export class DashboardStore {
  private readonly projects = inject(ProjectRepository);
  private readonly tasks = inject(PlanningTaskRepository);
  private readonly phases = inject(TimelinePhaseRepository);
  private readonly messages = inject(DiscordMessageRepository);
  private readonly metrics = inject(PerformanceMetricRepository);
  private readonly files = inject(ProjectFileRepository);
  private readonly logger = inject(LoggingService);
  private latestRequest = 0;

  private readonly currentSnapshot = signal<DashboardSnapshot | null>(null);
  private readonly currentLatency = signal<number | null>(null);
  private readonly lastLoadFailed = signal(false);

  readonly snapshot = this.currentSnapshot.asReadonly();
  readonly latency = this.currentLatency.asReadonly();
  readonly hasFailed = computed(() => this.lastLoadFailed() && !this.currentSnapshot());
  readonly isStale = computed(() => this.lastLoadFailed() && !!this.currentSnapshot());

  async load(): Promise<void> {
    const request = ++this.latestRequest;
    try {
      const startedAt = performance.now();
      const project = await this.projects.getCurrent();
      const latency = Math.round(performance.now() - startedAt);
      const [tasks, phases, messages, metrics, files] = await Promise.all([
        this.tasks.list(project.id),
        this.phases.list(project.id),
        this.messages.list(project.id),
        this.metrics.list(project.id),
        this.files.list(project.id),
      ]);
      if (request !== this.latestRequest) return;
      this.currentLatency.set(latency);
      this.currentSnapshot.set({ project, tasks, phases, messages, metrics, files });
      this.lastLoadFailed.set(false);
    } catch (error) {
      if (request !== this.latestRequest) return;
      this.logger.error('Dashboard load failed', error);
      this.currentLatency.set(null);
      this.lastLoadFailed.set(true);
    }
  }
}
