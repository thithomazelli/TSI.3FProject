import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CountUpComponent } from '../../../shared/components/count-up.component';

@Component({
  selector: 'tsi-ring-gauge',
  imports: [CountUpComponent],
  template: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="ring-progress" x2="1" y2="1">
          <stop stop-color="#5df6ff" />
          <stop offset="1" stop-color="#0276f8" />
        </linearGradient>
      </defs>
      <circle class="orbit" cx="60" cy="60" r="56" />
      <circle class="track" cx="60" cy="60" r="46" />
      <circle
        class="progress"
        cx="60"
        cy="60"
        r="46"
        pathLength="100"
        [class.empty]="value() === 0"
        [style.stroke-dashoffset]="100 - value()"
      />
    </svg>
    <p>
      <strong><tsi-count-up [value]="value()" />%</strong>
      {{ caption() }}
    </p>
  `,
  styles: `
    :host {
      position: relative;
      display: grid;
      place-items: center;
      width: 7.4rem;
      aspect-ratio: 1;
    }

    svg {
      position: absolute;
      inset: 0;
      transform: rotate(-90deg);
    }

    circle {
      fill: none;
    }

    .track {
      stroke: #24486e;
      stroke-width: 9;
    }

    .progress {
      stroke: url(#ring-progress);
      stroke-width: 9;
      stroke-linecap: round;
      stroke-dasharray: 100;
      filter: drop-shadow(0 0 5px rgb(0 200 255 / 80%));
      animation: sweep 1.6s 0.8s var(--ease-out) backwards;
      transition: stroke-dashoffset 1s var(--ease-out);
    }

    .empty {
      visibility: hidden;
    }

    .orbit {
      stroke: rgb(0 200 255 / 45%);
      stroke-width: 1.5;
      stroke-dasharray: 2 9;
      transform-origin: center;
      animation: orbit 24s linear infinite;
    }

    p {
      display: grid;
      justify-items: center;
      font-size: 0.75rem;
      text-transform: uppercase;
    }

    strong {
      font-size: 1.6rem;
      line-height: 1.15;
    }

    @keyframes sweep {
      from {
        stroke-dashoffset: 100;
      }
    }

    @keyframes orbit {
      to {
        transform: rotate(360deg);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RingGaugeComponent {
  readonly value = input.required<number>();
  readonly caption = input.required<string>();
}
