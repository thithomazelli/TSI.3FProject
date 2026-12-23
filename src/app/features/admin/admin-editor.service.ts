import { Injectable, inject, signal } from '@angular/core';
import { DashboardStore } from '../../core/services/dashboard.store';
import { LoggingService } from '../../core/services/logging.service';
import { ToastService } from '../../core/services/toast.service';
import { ProjectChanges, ProjectRepository } from '../../core/repositories/project.repositories';

@Injectable({ providedIn: 'root' })
export class AdminEditorService {
  private readonly projects = inject(ProjectRepository);
  private readonly store = inject(DashboardStore);
  private readonly toast = inject(ToastService);
  private readonly logger = inject(LoggingService);
  private readonly pending = signal(false);
  readonly busy = this.pending.asReadonly();

  saveProject(changes: ProjectChanges): Promise<boolean> {
    return this.run(() => this.projects.update(this.projectId, changes), 'Alterações salvas');
  }

  get projectId(): string {
    const project = this.store.snapshot()?.project;
    if (!project) throw new Error('Project is not loaded');
    return project.id;
  }

  async run(operation: () => Promise<unknown>, successMessage: string): Promise<boolean> {
    if (this.pending()) return false;
    this.pending.set(true);
    try {
      await operation();
      this.toast.show('success', successMessage);
      return true;
    } catch (error) {
      this.logger.error('Admin operation failed', error);
      this.toast.show('error', 'Não foi possível salvar. Tente novamente.');
      return false;
    } finally {
      await this.store.load();
      this.pending.set(false);
    }
  }
}
