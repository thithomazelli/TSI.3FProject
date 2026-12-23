import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'tsi-progress-bar',
  template: `
    <div
      class="track"
      role="progressbar"
      aria-valuemin="0"
      aria-valuemax="100"
      [attr.aria-valuenow]="value()"
      [attr.aria-label]="label()"
    >
      <div class="fill" [style.width.%]="value()"></div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      --thickness: 0.6rem;
    }

    .track {
      height: var(--thickness);
      border-radius: 99px;
      background: var(--color-track);
    }

    .fill {
      position: relative;
      height: 100%;
      overflow: hidden;
      border-radius: inherit;
      background: var(--gradient-progress);
      box-shadow: 0 0 1rem rgb(0 200 255 / 55%);
      transform-origin: left;
      animation: fill-in 1.4s 0.5s var(--ease-out) backwards;
      transition: width 0.9s var(--ease-out);
    }

    .fill::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(
        100deg,
        transparent 30%,
        rgb(255 255 255 / 65%) 50%,
        transparent 70%
      );
      animation: sheen 4s 2s ease-in-out infinite backwards;
    }

    @keyframes fill-in {
      from {
        transform: scaleX(0);
      }
    }

    @keyframes sheen {
      from {
        transform: translateX(-100%);
      }
      45%,
      to {
        transform: translateX(100%);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressBarComponent {
  readonly value = input.required<number>();
  readonly label = input.required<string>();
}
