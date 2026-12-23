import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule, ValidatorFn } from '@angular/forms';
import { map, startWith, switchMap } from 'rxjs';
import { Field, FieldValues, buildForm, fieldError, readForm } from './field';

@Component({
  selector: 'tsi-field-form',
  imports: [ReactiveFormsModule],
  templateUrl: './field-form.component.html',
  styleUrl: './field-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FieldFormComponent {
  private static nextId = 0;

  readonly fields = input.required<readonly Field[]>();
  readonly values = input.required<FieldValues>();
  readonly groupValidator = input<ValidatorFn>();
  readonly submitLabel = input('Salvar');
  readonly cancellable = input(false);
  readonly busy = input(false);
  readonly saved = output<FieldValues>();
  readonly cancelled = output<void>();
  readonly changed = output<FieldValues>();

  protected readonly formId = `form-${FieldFormComponent.nextId++}`;
  protected readonly submitted = signal(false);
  private readonly initialValues = computed(() => this.values(), {
    equal: (previous, current) => JSON.stringify(previous) === JSON.stringify(current),
  });
  protected readonly form = linkedSignal(() =>
    buildForm(this.fields(), this.initialValues(), this.groupValidator()),
  );
  private readonly revision = toSignal(
    toObservable(this.form).pipe(
      switchMap((form) =>
        form.events.pipe(
          startWith(null),
          map(() => {
            this.changed.emit(readForm(form));
            return {};
          }),
        ),
      ),
    ),
  );
  protected readonly errors = computed<Record<string, string | null>>(() => {
    this.revision();
    const form = this.form();
    return Object.fromEntries(
      this.fields().map((field) => [
        field.key,
        this.submitted() || form.controls[field.key].touched || form.controls[field.key].dirty
          ? fieldError(form, field)
          : null,
      ]),
    );
  });
  protected readonly groupErrors = computed<string[]>(() => {
    this.revision();
    return Object.values(this.form().errors ?? {}) as string[];
  });

  protected submit(): void {
    this.submitted.set(true);
    if (this.form().invalid || this.busy()) return;
    this.saved.emit(readForm(this.form()));
  }
}
