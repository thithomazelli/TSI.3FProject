import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';

const DURATION_MS = 1400;
const EASING_POWER = 4;

const prefersReducedMotion = (): boolean =>
  typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches;

@Component({
  selector: 'tsi-count-up',
  template: `<span aria-hidden="true">{{ displayed() }}</span
    ><span class="visually-hidden">{{ value() }}</span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountUpComponent {
  readonly value = input.required<number>();
  protected readonly displayed = signal(0);
  private frame = 0;

  constructor() {
    effect(() => {
      const target = this.value();
      untracked(() => this.animateTo(target));
    });
    inject(DestroyRef).onDestroy(() => cancelAnimationFrame(this.frame));
  }

  private animateTo(target: number): void {
    cancelAnimationFrame(this.frame);
    if (prefersReducedMotion()) {
      this.displayed.set(target);
      return;
    }
    const origin = this.displayed();
    const startedAt = performance.now();
    const step = (now: number): void => {
      const elapsed = Math.min(1, Math.max(0, (now - startedAt) / DURATION_MS));
      const eased = 1 - (1 - elapsed) ** EASING_POWER;
      this.displayed.set(elapsed === 1 ? target : Math.round(origin + (target - origin) * eased));
      if (elapsed < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }
}
