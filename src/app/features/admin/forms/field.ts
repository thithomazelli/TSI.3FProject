import { FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';

export type FieldValue = string | number | boolean | null;
export type FieldType =
  'text' | 'number' | 'range' | 'date' | 'month' | 'datetime-local' | 'url' | 'select' | 'checkbox';

export interface FieldOption {
  value: string;
  label: string;
}

export interface Field {
  key: string;
  label: string;
  type: FieldType;
  hint?: string;
  optional?: boolean;
  maxLength?: number;
  min?: number;
  max?: number;
  step?: number | 'any';
  options?: readonly FieldOption[];
}

export type FieldValues = Record<string, FieldValue>;
export type FieldForm = FormGroup<Record<string, FormControl<FieldValue>>>;

const HTTPS_PATTERN = /^https:\/\/\S+$/i;
const notBlank: ValidatorFn = ({ value }) =>
  typeof value === 'string' && !value.trim() ? { required: true } : null;
const integer: ValidatorFn = ({ value }) =>
  value === null || value === '' || Number.isInteger(value) ? null : { integer: true };

export const toOptions = (labels: Record<string, string>): FieldOption[] =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

const validatorsFor = (field: Field): ValidatorFn[] => [
  ...(field.optional || field.type === 'checkbox' ? [] : [Validators.required, notBlank]),
  ...(field.maxLength ? [Validators.maxLength(field.maxLength)] : []),
  ...(field.min === undefined ? [] : [Validators.min(field.min)]),
  ...(field.max === undefined ? [] : [Validators.max(field.max)]),
  ...(field.type === 'number' && field.step === undefined ? [integer] : []),
  ...(field.type === 'url' ? [Validators.pattern(HTTPS_PATTERN)] : []),
];

export const buildForm = (
  fields: readonly Field[],
  values: FieldValues,
  groupValidator?: ValidatorFn,
): FieldForm =>
  new FormGroup(
    Object.fromEntries(
      fields.map((field) => [
        field.key,
        new FormControl<FieldValue>(values[field.key] ?? null, validatorsFor(field)),
      ]),
    ),
    groupValidator,
  );

export const readForm = (form: FieldForm): FieldValues =>
  Object.fromEntries(
    Object.entries(form.getRawValue()).map(([key, value]) => {
      const normalized = typeof value === 'string' ? value.trim() : value;
      return [key, normalized === '' ? null : normalized];
    }),
  );

export const notGreaterThan =
  (smaller: string, larger: string, message: string): ValidatorFn =>
  (group) => {
    const low = group.get(smaller)?.value as FieldValue;
    const high = group.get(larger)?.value as FieldValue;
    return low !== null && high !== null && low > high ? { [smaller]: message } : null;
  };

export const fieldError = (form: FieldForm, field: Field): string | null => {
  const errors = form.controls[field.key].errors;
  if (!errors) return null;
  if (errors['required']) return 'Preencha este campo.';
  if (errors['maxlength']) return `Use no máximo ${field.maxLength} caracteres.`;
  if (errors['min']) return `O valor mínimo é ${field.min}.`;
  if (errors['max']) return `O valor máximo é ${field.max}.`;
  if (errors['integer']) return 'Use um número inteiro.';
  return 'O link deve começar com https://';
};
