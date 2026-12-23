import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { AccessType, ProjectStage, TaskStatus } from '../../../core/models/enums/project.enums';
import { PlanningTask, Project } from '../../../core/models/interfaces/project.interfaces';
import {
  PROJECT_ACCESS_LABELS,
  STAGE_LABELS,
  TASK_STATUS_LABELS,
} from '../../../core/models/labels';
import { formatDate } from '../../../core/utils/formatters';
import { planningProgress } from '../../../core/utils/progress';
import { CountUpComponent } from '../../../shared/components/count-up.component';
import { IconComponent, IconName } from '../../../shared/components/icon.component';
import { ProgressBarComponent } from '../../../shared/components/progress-bar.component';
import { PanelCardComponent } from '../panel-card.component';

const STATUS_ICONS: Record<TaskStatus, IconName> = {
  [TaskStatus.Done]: 'check',
  [TaskStatus.Pending]: 'clock',
  [TaskStatus.NotStarted]: 'minus',
};

@Component({
  selector: 'tsi-planning-card',
  imports: [PanelCardComponent, IconComponent, ProgressBarComponent, CountUpComponent],
  templateUrl: './planning-card.component.html',
  styleUrl: './planning-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlanningCardComponent {
  readonly project = input.required<Project>();
  readonly tasks = input.required<PlanningTask[]>();

  protected readonly TaskStatus = TaskStatus;
  protected readonly statusLabels = TASK_STATUS_LABELS;
  protected readonly statusIcons = STATUS_ICONS;
  protected readonly formatDate = formatDate;
  protected readonly stages = Object.values(ProjectStage).map((stage) => ({
    stage,
    label: STAGE_LABELS[stage],
  }));
  protected readonly progress = computed(() =>
    planningProgress(this.tasks(), this.project().progressOverride),
  );
  protected readonly accessLabel = computed(() => PROJECT_ACCESS_LABELS[this.project().accessType]);
  protected readonly accessIcon = computed<IconName>(() =>
    this.project().accessType === AccessType.Closed ? 'lock' : 'unlock',
  );
  protected readonly duration = computed(() => {
    const months = this.project().durationMonths;
    return `${months} ${months === 1 ? 'mês' : 'meses'}`;
  });
}
