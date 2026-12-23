import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { IconComponent } from '../../shared/components/icon.component';
import { CARD_LINKS, CardId, FocusStore } from './focus.store';

@Component({
  selector: 'tsi-focus-view',
  imports: [NgTemplateOutlet, IconComponent],
  template: `
    <dialog
      #dialog
      tabindex="-1"
      aria-label="Apresentação do painel"
      (close)="focus.close()"
      (keydown.arrowRight)="focus.next()"
      (keydown.arrowLeft)="focus.previous()"
    >
      <nav aria-label="Cards do painel">
        @for (link of links; track link.id) {
          <button
            type="button"
            [class.active]="link.id === focus.activeCard()"
            [attr.aria-current]="link.id === focus.activeCard() ? 'true' : null"
            (click)="focus.goTo(link.id)"
          >
            {{ link.label }}
          </button>
        }
        <button type="button" class="close" aria-label="Fechar" (click)="focus.close()">
          <tsi-icon name="close" />
        </button>
      </nav>
      @if (focus.isOpen()) {
        <div class="stage" [class]="focus.direction()">
          @for (id of [focus.activeCard()]; track id) {
            <div class="slide" [class]="id" animate.leave="leaving">
              <ng-container *ngTemplateOutlet="cardTemplate(); context: { $implicit: id }" />
            </div>
          }
        </div>
      }
      <footer>
        <button type="button" aria-label="Card anterior" (click)="focus.previous()">
          <tsi-icon name="previous" />
        </button>
        <span aria-live="polite">{{ focus.position() }} / {{ links.length }}</span>
        <button type="button" aria-label="Próximo card" (click)="focus.next()">
          <tsi-icon name="next" />
        </button>
      </footer>
    </dialog>
  `,
  styleUrl: './focus-view.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FocusViewComponent {
  readonly cardTemplate = input.required<TemplateRef<{ $implicit: CardId }>>();
  protected readonly focus = inject(FocusStore);
  protected readonly links = CARD_LINKS;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.focus.isOpen() && !dialog.open) {
        dialog.showModal();
        dialog.focus();
      }
      if (!this.focus.isOpen() && dialog.open) dialog.close();
    });
  }
}
