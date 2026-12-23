import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PerformanceMetric } from '../../../core/models/interfaces/project.interfaces';
import { CountUpComponent } from '../../../shared/components/count-up.component';
import { PerformanceBarsComponent } from '../charts/performance-bars.component';
import { PanelCardComponent } from '../panel-card.component';

@Component({
  selector: 'tsi-performance-card',
  imports: [PanelCardComponent, CountUpComponent, PerformanceBarsComponent],
  template: `
    <tsi-panel-card cardId="performance" icon="chart" heading="Desempenho">
      <div class="layout">
        <tsi-performance-bars [values]="bars()" />
        <ul>
          @for (metric of metrics(); track metric.id) {
            <li>
              <i></i>
              <span>{{ metric.label }}</span>
              <b><tsi-count-up [value]="metric.percentage" />%</b>
              <em [style.width.%]="metric.percentage"></em>
            </li>
          } @empty {
            <li>Sem indicadores</li>
          }
        </ul>
      </div>
    </tsi-panel-card>
  `,
  styles: `
    :host {
      display: block;
      min-height: 0;
    }

    .layout {
      display: grid;
      flex: 1;
      grid-template-columns: 1.25fr 1fr;
      gap: 1rem;
      min-height: 0;
      padding: 0.6rem 0 0.2rem;
    }

    ul {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 0;
      overflow: hidden auto;
      scrollbar-width: none;
    }

    li {
      position: relative;
      display: flex;
      flex: none;
      align-items: center;
      gap: 0.6rem;
      padding: 0.05rem 0 0.2rem;
      font-size: 0.86rem;
      text-transform: uppercase;
    }

    span {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    b {
      font-weight: 600;
    }

    i {
      --tone: #7d9cc4;
      flex: none;
      width: 0.8rem;
      height: 0.8rem;
      border-radius: 0.15rem;
      background: var(--tone);
    }

    em {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 0.12rem;
      border-radius: 1px;
      background: linear-gradient(90deg, var(--color-blue), var(--color-cyan));
      transform-origin: left;
      animation: meter-in 1.2s 1.2s var(--ease-out) backwards;
      transition: width 0.8s var(--ease-out);
    }

    li:nth-child(1) i {
      --tone: #00cdf5;
    }

    li:nth-child(2) i {
      --tone: #eaf4ff;
    }

    li:nth-child(3) i {
      --tone: #bdd4f1;
    }

    @keyframes meter-in {
      from {
        transform: scaleX(0);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerformanceCardComponent {
  readonly metrics = input.required<PerformanceMetric[]>();
  readonly bars = input.required<number[]>();
}
