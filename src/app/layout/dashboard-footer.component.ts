import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Project } from '../core/models/interfaces/project.interfaces';
import { LEVEL_LABELS, MARKET_LABELS } from '../core/models/labels';
import { ClockService } from '../core/services/clock.service';
import {
  formatBrasiliaDate,
  formatBrasiliaTime,
  toBrasiliaIsoDate,
} from '../core/utils/formatters';
import { elapsedProgress } from '../core/utils/progress';
import { ProgressBarComponent } from '../shared/components/progress-bar.component';

@Component({
  selector: 'tsi-dashboard-footer',
  imports: [ProgressBarComponent],
  template: `
    <svg viewBox="0 0 1600 58" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 13H10L24 1H1576L1590 13H1600" />
    </svg>
    <p class="clock">
      [ {{ time() }} <span>{{ date() }}</span> ]
    </p>
    <ul>
      <li>
        Mercado: <b>{{ marketLabel() }}</b>
      </li>
      <li>
        Liquidez: <b>{{ liquidityLabel() }}</b>
      </li>
      <li>
        Volatilidade: <b>{{ volatilityLabel() }}</b>
      </li>
    </ul>
    <tsi-progress-bar
      label="Tempo decorrido do projeto"
      [title]="'Tempo decorrido do projeto: ' + elapsed() + '%'"
      [value]="elapsed()"
    />
    <span class="shapes" aria-hidden="true"><i></i>△ □</span>
    <span class="ticks" aria-hidden="true"></span>
    <p class="mottos">
      @for (motto of project().mottos; track $index) {
        <span>[ {{ motto }} ]</span>
      }
    </p>
  `,
  styles: `
    :host {
      position: relative;
      display: flex;
      align-items: center;
      gap: 2.4rem;
      height: 3.6rem;
      padding: 0 2.4rem;
      font-size: 0.92rem;
      text-transform: uppercase;
      white-space: nowrap;
      animation: footer-in 0.8s var(--ease-out) backwards;
    }

    svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    path {
      fill: none;
      stroke: #2d69a8;
      stroke-width: 1.5;
      vector-effect: non-scaling-stroke;
    }

    .clock {
      font-variant-numeric: tabular-nums;
    }

    .clock span {
      margin-left: 1rem;
    }

    ul {
      display: flex;
    }

    li {
      padding: 0 1.2rem;
      border-left: 1px solid #8098b4;
      line-height: 1;
    }

    b {
      color: #2ee6d8;
      font-weight: 600;
    }

    tsi-progress-bar {
      --thickness: 0.45rem;
      flex: 1;
    }

    .shapes {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 1.4rem;
      line-height: 1;
    }

    .shapes i {
      width: 1.3rem;
      height: 1.3rem;
      border: 0.14rem solid #22c6ee;
      border-radius: 50%;
      background: radial-gradient(circle, #22c6ee 32%, transparent 38%);
    }

    .ticks {
      width: 5rem;
      height: 1.1rem;
      background: repeating-linear-gradient(90deg, #1f8f9c 0 0.12rem, transparent 0.12rem 0.74rem);
    }

    .mottos {
      display: flex;
      gap: 0.8rem;
    }

    @keyframes footer-in {
      from {
        opacity: 0;
        transform: translateY(100%);
      }
    }

    @media (max-width: 1279px) {
      :host {
        flex-wrap: wrap;
        justify-content: center;
        gap: 1rem 1.5rem;
        height: auto;
        padding: 1.2rem 1rem;
        border-top: 1px solid #2d69a8;
      }

      svg,
      .shapes,
      .ticks {
        display: none;
      }

      ul {
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.6rem 0;
      }

      li:first-child {
        border: 0;
      }

      tsi-progress-bar {
        order: -1;
        flex-basis: 100%;
      }

      .mottos {
        flex-wrap: wrap;
        justify-content: center;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardFooterComponent {
  readonly project = input.required<Project>();

  private readonly clock = inject(ClockService);
  private readonly today = computed(() => toBrasiliaIsoDate(this.clock.now()));
  protected readonly time = computed(() => formatBrasiliaTime(this.clock.now()));
  protected readonly date = computed(() => formatBrasiliaDate(this.clock.now()));
  protected readonly marketLabel = computed(() => MARKET_LABELS[this.project().marketStatus]);
  protected readonly liquidityLabel = computed(() => LEVEL_LABELS[this.project().liquidity]);
  protected readonly volatilityLabel = computed(() => LEVEL_LABELS[this.project().volatility]);
  protected readonly elapsed = computed(() =>
    elapsedProgress(this.project().startDate, this.project().durationMonths, this.today()),
  );
}
