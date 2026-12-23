import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from './shared/components/toast.component';

@Component({
  selector: 'tsi-root',
  imports: [RouterOutlet, ToastComponent],
  template: `
    <router-outlet />
    <tsi-toast />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
