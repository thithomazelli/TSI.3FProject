export type CandleTone = 'blue' | 'cyan' | 'silver';

export interface Candle {
  x: number;
  high: number;
  low: number;
  top: number;
  bottom: number;
  tone: CandleTone;
}

export const ILLUSTRATIVE_CANDLES: readonly Candle[] = [
  { x: 9, high: 58, low: 108, top: 68, bottom: 94, tone: 'blue' },
  { x: 26, high: 48, low: 86, top: 58, bottom: 77, tone: 'blue' },
  { x: 44, high: 37, low: 78, top: 47, bottom: 68, tone: 'blue' },
  { x: 61, high: 19, low: 59, top: 29, bottom: 50, tone: 'cyan' },
  { x: 79, high: 33, low: 67, top: 40, bottom: 55, tone: 'silver' },
  { x: 97, high: 47, low: 76, top: 55, bottom: 65, tone: 'silver' },
  { x: 114, high: 49, low: 84, top: 62, bottom: 73, tone: 'silver' },
  { x: 126, high: 55, low: 88, top: 64, bottom: 79, tone: 'cyan' },
  { x: 140, high: 56, low: 88, top: 64, bottom: 79, tone: 'cyan' },
  { x: 158, high: 50, low: 91, top: 62, bottom: 79, tone: 'silver' },
  { x: 175, high: 72, low: 98, top: 80, bottom: 90, tone: 'cyan' },
  { x: 192, high: 64, low: 109, top: 74, bottom: 99, tone: 'cyan' },
  { x: 210, high: 51, low: 86, top: 62, bottom: 76, tone: 'cyan' },
  { x: 229, high: 52, low: 77, top: 61, bottom: 68, tone: 'silver' },
  { x: 248, high: 55, low: 92, top: 64, bottom: 82, tone: 'blue' },
  { x: 264, high: 42, low: 76, top: 52, bottom: 67, tone: 'blue' },
  { x: 282, high: 42, low: 62, top: 50, bottom: 56, tone: 'silver' },
  { x: 299, high: 31, low: 71, top: 40, bottom: 60, tone: 'cyan' },
  { x: 317, high: 25, low: 51, top: 34, bottom: 43, tone: 'silver' },
  { x: 334, high: 20, low: 57, top: 28, bottom: 47, tone: 'cyan' },
  { x: 350, high: 8, low: 40, top: 18, bottom: 32, tone: 'cyan' },
  { x: 369, high: 10, low: 34, top: 18, bottom: 25, tone: 'silver' },
  { x: 388, high: 8, low: 47, top: 18, bottom: 37, tone: 'cyan' },
  { x: 405, high: 24, low: 55, top: 34, bottom: 45, tone: 'silver' },
  { x: 422, high: 29, low: 69, top: 41, bottom: 59, tone: 'blue' },
  { x: 439, high: 22, low: 54, top: 30, bottom: 45, tone: 'silver' },
  { x: 455, high: 37, low: 69, top: 44, bottom: 59, tone: 'silver' },
  { x: 471, high: 49, low: 76, top: 57, bottom: 67, tone: 'cyan' },
  { x: 486, high: 57, low: 86, top: 66, bottom: 78, tone: 'silver' },
  { x: 503, high: 65, low: 101, top: 74, bottom: 92, tone: 'blue' },
  { x: 519, high: 35, low: 85, top: 44, bottom: 77, tone: 'blue' },
  { x: 534, high: 58, low: 90, top: 68, bottom: 80, tone: 'cyan' },
  { x: 553, high: 50, low: 87, top: 60, bottom: 77, tone: 'blue' },
  { x: 571, high: 31, low: 71, top: 41, bottom: 62, tone: 'blue' },
  { x: 588, high: 29, low: 52, top: 37, bottom: 45, tone: 'blue' },
  { x: 604, high: 13, low: 57, top: 23, bottom: 48, tone: 'blue' },
  { x: 621, high: 31, low: 57, top: 39, bottom: 49, tone: 'silver' },
  { x: 637, high: 41, low: 75, top: 49, bottom: 65, tone: 'blue' },
  { x: 654, high: 31, low: 61, top: 41, bottom: 55, tone: 'silver' },
  { x: 670, high: 44, low: 91, top: 55, bottom: 78, tone: 'silver' },
  { x: 686, high: 69, low: 94, top: 78, bottom: 86, tone: 'silver' },
  { x: 702, high: 64, low: 109, top: 74, bottom: 99, tone: 'blue' },
  { x: 718, high: 29, low: 85, top: 44, bottom: 74, tone: 'blue' },
  { x: 734, high: 34, low: 63, top: 41, bottom: 53, tone: 'silver' },
  { x: 751, high: 45, low: 85, top: 54, bottom: 74, tone: 'blue' },
  { x: 769, high: 34, low: 67, top: 44, bottom: 57, tone: 'blue' },
  { x: 788, high: 28, low: 66, top: 38, bottom: 56, tone: 'blue' },
  { x: 805, high: 21, low: 50, top: 29, bottom: 40, tone: 'silver' },
  { x: 823, high: 3, low: 40, top: 13, bottom: 31, tone: 'blue' },
];
