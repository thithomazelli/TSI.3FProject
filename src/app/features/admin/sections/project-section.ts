import { Directive, computed, inject } from '@angular/core';
import { DashboardSnapshot } from '../../../core/models/interfaces/project.interfaces';
import { DashboardStore } from '../../../core/services/dashboard.store';
import { AdminEditorService } from '../admin-editor.service';

@Directive()
export abstract class ProjectSection {
  protected readonly editor = inject(AdminEditorService);
  private readonly store = inject(DashboardStore);
  protected readonly data = computed<DashboardSnapshot>(() => {
    const snapshot = this.store.snapshot();
    if (!snapshot) throw new Error('Dashboard is not loaded');
    return snapshot;
  });
}
