import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { PROJECT_STATUS_LABELS } from '../../core/models/labels';
import { DashboardStore } from '../../core/services/dashboard.store';
import { formatMonth } from '../../core/utils/formatters';
import { DashboardFooterComponent } from '../../layout/dashboard-footer.component';
import { DashboardHeaderComponent } from '../../layout/dashboard-header.component';
import { AccountsCardComponent } from './cards/accounts-card.component';
import { DiscordCardComponent } from './cards/discord-card.component';
import { FilesCardComponent } from './cards/files-card.component';
import { PerformanceCardComponent } from './cards/performance-card.component';
import { PlanningCardComponent } from './cards/planning-card.component';
import { TimelineCardComponent } from './cards/timeline-card.component';
import { FocusViewComponent } from './focus-view.component';
import { FocusStore } from './focus.store';

const REFRESH_INTERVAL_MS = 60_000;

@Component({
  selector: 'tsi-dashboard-page',
  imports: [
    DashboardHeaderComponent,
    DashboardFooterComponent,
    PlanningCardComponent,
    TimelineCardComponent,
    AccountsCardComponent,
    DiscordCardComponent,
    PerformanceCardComponent,
    FilesCardComponent,
    FocusViewComponent,
  ],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
  providers: [FocusStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent {
  protected readonly store = inject(DashboardStore);
  protected readonly focus = inject(FocusStore);
  protected readonly statusLabel = computed(() => {
    const project = this.store.snapshot()?.project;
    return project ? PROJECT_STATUS_LABELS[project.status] : '';
  });
  protected readonly period = computed(() => {
    const project = this.store.snapshot()?.project;
    return project ? formatMonth(project.referenceMonth) : '';
  });

  constructor() {
    void this.store.load();
    const timer = setInterval(() => void this.store.load(), REFRESH_INTERVAL_MS);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
