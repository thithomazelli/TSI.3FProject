import {
  brasiliaInputToIso,
  formatBrasiliaDate,
  formatBrasiliaTime,
  formatDate,
  formatDayMonth,
  formatFileSize,
  formatMessageTime,
  formatMonth,
  formatUtcTime,
  toBrasiliaInput,
} from './formatters';

const JUST_AFTER_UTC_MIDNIGHT = new Date('2027-01-15T01:02:03Z');

describe('formatters', () => {
  it('formats dates without shifting the day', () => {
    expect(formatDate('2027-01-15')).toBe('15/01/2027');
    expect(formatDayMonth('2027-01-07')).toBe('07/01');
    expect(formatMonth('2027-01-01')).toBe('janeiro de 2027');
  });

  it('separates UTC from Brasília time', () => {
    expect(formatUtcTime(JUST_AFTER_UTC_MIDNIGHT)).toBe('01:02:03');
    expect(formatBrasiliaTime(JUST_AFTER_UTC_MIDNIGHT)).toBe('22:02:03');
    expect(formatBrasiliaDate(JUST_AFTER_UTC_MIDNIGHT)).toBe('14/01/2027');
  });

  it('round-trips the admin date and time input', () => {
    expect(brasiliaInputToIso('2026-12-16T14:28')).toBe('2026-12-16T17:28:00.000Z');
    expect(toBrasiliaInput('2026-12-16T17:28:00+00:00')).toBe('2026-12-16T14:28');
    expect(formatMessageTime('2026-12-16T17:28:00+00:00')).toBe('14:28');
  });

  it('formats file sizes in megabytes', () => {
    expect(formatFileSize(13002342)).toBe('12.4 MB');
  });
});
