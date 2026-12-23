import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PhaseStatus } from '../../../core/models/enums/project.enums';
import { TimelinePhase } from '../../../core/models/interfaces/project.interfaces';
import { PHASE_STATUS_LABELS } from '../../../core/models/labels';
import { formatDayMonth } from '../../../core/utils/formatters';
import { IconComponent } from '../../../shared/components/icon.component';
import { CandleChartComponent } from '../charts/candle-chart.component';
import { PanelCardComponent } from '../panel-card.component';

@Component({
  selector: 'tsi-timeline-card',
  imports: [PanelCardComponent, IconComponent, CandleChartComponent],
  template: `
    <tsi-panel-card cardId="timeline" icon="trend" heading="Linha do tempo do projeto">
      <ol class="phases">
        @for (phase of phases(); track phase.id; let index = $index, last = $last) {
          <li
            [class]="phase.status"
            [style.--index]="index"
            [attr.aria-current]="phase.status === PhaseStatus.Current ? 'step' : null"
          >
            <span class="marker" [title]="statusLabels[phase.status]">
              @if (phase.status === PhaseStatus.Done) {
                <tsi-icon name="check" />
              }
              <span class="visually-hidden">{{ statusLabels[phase.status] }}</span>
            </span>
            <span class="name">
              {{ phase.name }}
              @if (!last) {
                <i class="arrow"></i>
              }
            </span>
            <span class="period"
              >{{ formatDayMonth(phase.startDate) }} – {{ formatDayMonth(phase.endDate) }}</span
            >
            <span class="description">{{ phase.description }}</span>
          </li>
        } @empty {
          <li>Nenhuma fase cadastrada</li>
        }
      </ol>
      <tsi-candle-chart />
    </tsi-panel-card>
  `,
  styleUrl: './timeline-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineCardComponent {
  readonly phases = input.required<TimelinePhase[]>();
  protected readonly PhaseStatus = PhaseStatus;
  protected readonly statusLabels = PHASE_STATUS_LABELS;
  protected readonly formatDayMonth = formatDayMonth;
}
