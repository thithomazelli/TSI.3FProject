import { Field, buildForm, fieldError, notGreaterThan, readForm } from './field';

const errorOf = (field: Omit<Field, 'key' | 'label'>, value: string | number | null) => {
  const definition: Field = { key: 'x', label: 'X', ...field };
  return fieldError(buildForm([definition], { x: value }), definition);
};

describe('admin fields', () => {
  it('requires a value unless optional', () => {
    expect(errorOf({ type: 'text' }, '   ')).toBe('Preencha este campo.');
    expect(errorOf({ type: 'number' }, null)).toBe('Preencha este campo.');
    expect(errorOf({ type: 'text', optional: true }, '')).toBeNull();
  });

  it('validates number limits and integers', () => {
    expect(errorOf({ type: 'number', min: 0 }, -1)).toBe('O valor mínimo é 0.');
    expect(errorOf({ type: 'number', max: 100 }, 101)).toBe('O valor máximo é 100.');
    expect(errorOf({ type: 'number' }, 1.5)).toBe('Use um número inteiro.');
    expect(errorOf({ type: 'number', step: 'any' }, 1.5)).toBeNull();
  });

  it('accepts only https links', () => {
    expect(errorOf({ type: 'url' }, 'javascript:alert(1)')).toContain('https://');
    expect(errorOf({ type: 'url' }, 'http://a.com')).toContain('https://');
    expect(errorOf({ type: 'url' }, 'https://a.com/b')).toBeNull();
  });

  it('trims text and turns blanks into null', () => {
    const fields: Field[] = [
      { key: 'a', label: 'A', type: 'text' },
      { key: 'b', label: 'B', type: 'text', optional: true },
    ];
    expect(readForm(buildForm(fields, { a: ' oi ', b: ' ' }))).toEqual({ a: 'oi', b: null });
  });

  it('compares related fields', () => {
    const fields: Field[] = [
      { key: 'low', label: 'L', type: 'number' },
      { key: 'high', label: 'H', type: 'number' },
    ];
    const validator = notGreaterThan('low', 'high', 'invalid');
    expect(buildForm(fields, { low: 2, high: 1 }, validator).errors).toEqual({ low: 'invalid' });
    expect(buildForm(fields, { low: 1, high: 1 }, validator).valid).toBe(true);
  });
});
