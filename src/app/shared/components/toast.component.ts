import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../core/services/toast.service';
import { IconComponent } from './icon.component';

@Component({
  selector: 'tsi-toast',
  imports: [IconComponent],
  template: `
    <div class="stack" role="status" aria-live="polite">
      @for (toast of toasts(); track toast.id) {
        <div class="toast" [class.error]="toast.tone === 'error'" animate.leave="leaving">
          <tsi-icon [name]="toast.tone === 'error' ? 'close' : 'check'" />
          <span>{{ toast.message }}</span>
        </div>
      }
    </div>
  `,
  styles: `
    .stack {
      position: fixed;
      right: 1.5rem;
      bottom: 1.5rem;
      z-index: 10;
      display: grid;
      gap: 0.75rem;
      max-width: calc(100vw - 3rem);
    }

    .toast {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.9rem 1.2rem;
      border: 1px solid var(--color-success);
      border-radius: 0.75rem;
      background: var(--color-surface-raised);
      box-shadow: 0 1rem 2.5rem rgb(0 0 0 / 60%);
      animation: toast-in 0.4s var(--ease-out);
    }

    .toast tsi-icon {
      color: var(--color-success);
    }

    .toast.error {
      border-color: var(--color-danger);
    }

    .toast.error tsi-icon {
      color: var(--color-danger);
    }

    .leaving {
      animation: toast-out 0.25s var(--ease-in) forwards;
    }

    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translateX(2rem);
      }
    }

    @keyframes toast-out {
      to {
        opacity: 0;
        transform: translateX(2rem);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  protected readonly toasts = inject(ToastService).toasts;
}
