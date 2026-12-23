type Row = Record<string, unknown>;

const toCamel = (key: string): string =>
  key.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase());

const toSnake = (key: string): string =>
  key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

const mapKeys = (source: object, transform: (key: string) => string): Row =>
  Object.fromEntries(Object.entries(source).map(([key, value]) => [transform(key), value]));

export const fromRow = <T>(row: object): T => mapKeys(row, toCamel) as T;

export const toRow = (model: object): Row => mapKeys(model, toSnake);
