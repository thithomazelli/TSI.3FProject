import { fromRow, toRow } from './case-mapper';

describe('case mapper', () => {
  const row = { accounts_target: 15, performance_bars: [1, 2], url: null };
  const model = { accountsTarget: 15, performanceBars: [1, 2], url: null };

  it('maps rows to models', () => expect(fromRow(row)).toEqual(model));
  it('maps models to rows', () => expect(toRow(model)).toEqual(row));
});
