import { ChangeDetectionStrategy, Component, ElementRef, inject, input } from '@angular/core';
import { IconComponent, IconName } from '../../shared/components/icon.component';
import { CardId, FocusStore } from './focus.store';

@Component({
  selector: 'tsi-panel-card',
  imports: [IconComponent],
  template: `
    <header>
      <span class="badge"><tsi-icon [name]="icon()" /></span>
      <h2 [class.stacked]="stacked()">
        {{ heading() }}
        @if (accent()) {
          <em>{{ accent() }}</em>
        }
      </h2>
      <ng-content select="[cardActions]" />
      <button
        type="button"
        class="expand"
        [title]="'Ampliar ' + heading()"
        [attr.aria-label]="'Ampliar ' + heading()"
        (click)="focus.open(cardId())"
      >
        <i></i><i></i><i></i>
      </button>
    </header>
    <div class="body"><ng-content /></div>
  `,
  styleUrl: './panel-card.component.scss',
  host: {
    '[class.featured]': 'featured()',
    '(pointermove)': 'trackPointer($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PanelCardComponent {
  readonly cardId = input.required<CardId>();
  readonly icon = input.required<IconName>();
  readonly heading = input.required<string>();
  readonly accent = input<string>();
  readonly stacked = input(false);
  readonly featured = input(false);

  protected readonly focus = inject(FocusStore);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected trackPointer(event: PointerEvent): void {
    const bounds = this.element.getBoundingClientRect();
    this.element.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    this.element.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  }
}
