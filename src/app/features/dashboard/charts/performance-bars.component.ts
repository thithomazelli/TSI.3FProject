import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'tsi-performance-bars',
  template: `
    <ul aria-label="Evolução do desempenho">
      @for (value of values(); track $index) {
        <li
          tabindex="0"
          [class.recent]="$index >= values().length / 2"
          [style.--index]="$index"
          [attr.aria-label]="'Etapa ' + ($index + 1) + ': ' + value"
        >
          <span class="column" [style.height.%]="value">
            <strong>{{ value }}</strong>
          </span>
        </li>
      }
    </ul>
  `,
  styles: `
    :host {
      display: block;
      min-height: 5.5rem;
    }

    ul {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      height: 100%;
      border-bottom: 1px solid rgb(90 140 190 / 35%);
      background:
        linear-gradient(rgb(70 130 190 / 12%) 1px, transparent 1px) 0 0 / 100% 25%,
        linear-gradient(90deg, rgb(70 130 190 / 12%) 1px, transparent 1px) 0 0 / 16.66% 100%;
    }

    li {
      display: flex;
      flex: 1;
      align-items: flex-end;
      justify-content: center;
      height: 100%;
      border-radius: 0.3rem;
    }

    .column {
      position: relative;
      width: min(62%, 1.5rem);
      border-radius: 0.25rem 0.25rem 0 0;
      background: linear-gradient(#90abc9, #3c5270);
      transform-origin: bottom;
      animation: grow 1s calc(0.8s + var(--index) * 90ms) cubic-bezier(0.34, 1.4, 0.64, 1) backwards;
      transition:
        height 0.8s var(--ease-out),
        filter 0.25s;
    }

    .recent .column {
      background: linear-gradient(#5df6ff, #12b4ff 45%, #0057ff);
      box-shadow: 0 0 1.1rem rgb(0 160 255 / 50%);
    }

    strong {
      position: absolute;
      bottom: calc(100% + 0.35rem);
      left: 50%;
      padding: 0.15rem 0.45rem;
      border: 1px solid var(--color-cyan);
      border-radius: 0.3rem;
      background: var(--color-surface-raised);
      font-size: 0.8rem;
      opacity: 0;
      transform: translate(-50%, 0.4rem);
      transition:
        opacity 0.2s,
        transform 0.3s var(--ease-out);
      pointer-events: none;
      z-index: 1;
    }

    li:is(:hover, :focus-visible) {
      .column {
        filter: brightness(1.25);
      }

      strong {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    }

    @keyframes grow {
      from {
        transform: scaleY(0);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerformanceBarsComponent {
  readonly values = input.required<number[]>();
}
