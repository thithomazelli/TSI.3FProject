const LOCALE = 'pt-BR';
const TIME_ZONE = 'America/Sao_Paulo';
export const BYTES_PER_MEGABYTE = 1024 * 1024;

const brasiliaTime = new Intl.DateTimeFormat(LOCALE, { timeStyle: 'medium', timeZone: TIME_ZONE });
const brasiliaIsoDate = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE });
const messageTime = new Intl.DateTimeFormat(LOCALE, {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: TIME_ZONE,
});
const messageDateTime = new Intl.DateTimeFormat(LOCALE, {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: TIME_ZONE,
});
const utcTime = new Intl.DateTimeFormat(LOCALE, { timeStyle: 'medium', timeZone: 'UTC' });
const monthName = new Intl.DateTimeFormat(LOCALE, {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatBrasiliaTime = (date: Date): string => brasiliaTime.format(date);

export const formatUtcTime = (date: Date): string => utcTime.format(date);

export const toBrasiliaIsoDate = (date: Date): string => brasiliaIsoDate.format(date);

export const formatDate = (isoDate: string): string => isoDate.split('-').reverse().join('/');

export const formatBrasiliaDate = (date: Date): string => formatDate(toBrasiliaIsoDate(date));

export const formatDayMonth = (isoDate: string): string => formatDate(isoDate).slice(0, 5);

export const formatMonth = (isoDate: string): string =>
  monthName.format(new Date(`${isoDate}T00:00:00Z`));

export const formatMessageTime = (timestamp: string): string =>
  messageTime.format(new Date(timestamp));

export const formatMessageDateTime = (timestamp: string): string =>
  messageDateTime.format(new Date(timestamp));

export const formatFileSize = (bytes: number): string =>
  `${(bytes / BYTES_PER_MEGABYTE).toFixed(1)} MB`;

const inputDateTime = new Intl.DateTimeFormat('sv-SE', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: TIME_ZONE,
});
const BRASILIA_OFFSET = '-03:00';

export const toBrasiliaInput = (timestamp: string): string =>
  inputDateTime.format(new Date(timestamp)).replace(' ', 'T');

export const brasiliaInputToIso = (value: string): string =>
  new Date(`${value}${BRASILIA_OFFSET}`).toISOString();
