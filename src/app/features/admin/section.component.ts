import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'tsi-section',
  template: `
    <header>
      <h1>{{ heading() }}</h1>
      <p>{{ description() }}</p>
    </header>
    <ng-content />
  `,
  styles: `
    :host {
      display: grid;
      gap: 2.2rem;
    }

    h1 {
      margin-bottom: 0.4rem;
      font: 700 2.6rem/1 var(--font-display);
      letter-spacing: 0;
      text-transform: uppercase;
    }

    p {
      color: var(--color-text-muted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionComponent {
  readonly heading = input.required<string>();
  readonly description = input.required<string>();
}
