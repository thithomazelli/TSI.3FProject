import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { version } from '../../../package.json';
import { ClockService } from '../core/services/clock.service';
import { formatUtcTime } from '../core/utils/formatters';
import { IconComponent } from '../shared/components/icon.component';

@Component({
  selector: 'tsi-dashboard-header',
  imports: [RouterLink, IconComponent],
  template: `
    <svg viewBox="0 0 1600 64" preserveAspectRatio="none" aria-hidden="true">
      <path class="tab" d="M648 44L682 9H918L952 44Z" />
      <path
        class="line"
        d="M0 44H12L22 56H290L304 44H648L682 9H918L952 44H1282L1296 57H1575L1588 44H1600"
      />
      <path class="glow" d="M640 44H648L682 9H918L952 44H960" />
    </svg>
    <p class="brand">{{ brand() }}</p>
    <p class="tab-name">{{ name() }} <b>////</b></p>
    <dl>
      <div title="Horário universal">
        <dt>UTC</dt>
        <dd>{{ utcTime() }}</dd>
      </div>
      <div title="Tempo de resposta do banco de dados">
        <dt>PING</dt>
        <dd>{{ latency() === null ? '--' : latency() + 'ms' }}</dd>
      </div>
      <div title="Versão do painel">
        <dt>V</dt>
        <dd>{{ version }}</dd>
      </div>
    </dl>
    <span class="ticks" aria-hidden="true"></span>
    <a routerLink="/admin" title="Abrir administração" aria-label="Abrir administração">
      <tsi-icon name="user" />
    </a>
  `,
  styles: `
    :host {
      position: relative;
      display: flex;
      align-items: center;
      gap: 1.6rem;
      height: 4rem;
      padding: 0 2rem 0.7rem 2.4rem;
      animation: header-in 0.8s var(--ease-out) backwards;
    }

    svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
    }

    path {
      fill: none;
      vector-effect: non-scaling-stroke;
    }

    .line {
      stroke: #2d69a8;
      stroke-width: 1.5;
    }

    .glow {
      stroke: #2fa8ff;
      stroke-width: 2;
      filter: drop-shadow(0 0 6px #0a8cff);
    }

    .tab {
      fill: rgb(6 40 84 / 55%);
    }

    p,
    dl,
    a {
      position: relative;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      margin-right: auto;
      font: italic 700 1.75rem/1 var(--font-display);
      text-transform: uppercase;
    }

    .brand::after {
      content: '';
      width: 2.8rem;
      height: 0.25rem;
      border-radius: 9px;
      background: linear-gradient(90deg, #0a6cff, #3aa7ff);
      box-shadow: 0 0 0.8rem rgb(0 120 255 / 80%);
    }

    .tab-name {
      position: absolute;
      top: 0.75rem;
      left: 50%;
      font: 600 1.75rem/1 var(--font-display);
      text-transform: uppercase;
      transform: translateX(-50%);
      white-space: nowrap;
    }

    .tab-name b {
      margin-left: 1.6rem;
      color: #18b9e8;
      font-size: 1.2rem;
    }

    dl {
      color: #2fd0c8;
      font-size: 0.86rem;
      line-height: 1.08;
    }

    dl div {
      display: grid;
      grid-template-columns: 2.3rem 4.6rem;
    }

    .ticks {
      width: 5rem;
      height: 1rem;
      background: repeating-linear-gradient(90deg, #1f8f9c 0 0.12rem, transparent 0.12rem 0.74rem);
      animation: tick-glow 3s ease-in-out infinite;
    }

    a {
      display: grid;
      color: #55c9ea;
      font-size: 2rem;
      transition:
        color 0.2s,
        filter 0.2s;
    }

    a:hover {
      color: #fff;
      filter: drop-shadow(0 0 0.6rem #00c8ff);
    }

    @keyframes header-in {
      from {
        opacity: 0;
        transform: translateY(-100%);
      }
    }

    @keyframes tick-glow {
      50% {
        opacity: 0.45;
      }
    }

    @media (max-width: 1279px) {
      :host {
        gap: 1rem;
        padding: 0 1rem;
        border-bottom: 1px solid #2d69a8;
      }

      svg,
      .tab-name,
      .ticks {
        display: none;
      }

      .brand {
        font-size: 1.4rem;
      }
    }

    @media (max-width: 420px) {
      .brand::after {
        display: none;
      }

      dl {
        font-size: 0.72rem;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardHeaderComponent {
  readonly brand = input.required<string>();
  readonly name = input.required<string>();
  readonly latency = input.required<number | null>();

  private readonly clock = inject(ClockService);
  protected readonly version = version;
  protected readonly utcTime = computed(() => formatUtcTime(this.clock.now()));
}
