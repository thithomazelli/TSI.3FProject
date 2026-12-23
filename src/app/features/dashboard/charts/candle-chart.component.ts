import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ILLUSTRATIVE_CANDLES } from './illustrative-candles';

const WIDTH = 834;
const HEIGHT = 116;
const BODY_WIDTH = 9;
const AVERAGE_REACH = 2;

interface Point {
  x: number;
  y: number;
}

const averageLine: Point[] = ILLUSTRATIVE_CANDLES.map((candle, index) => {
  const neighbours = ILLUSTRATIVE_CANDLES.slice(
    Math.max(0, index - AVERAGE_REACH),
    index + AVERAGE_REACH + 1,
  );
  const total = neighbours.reduce((sum, { top, bottom }) => sum + (top + bottom) / 2, 0);
  return { x: candle.x, y: total / neighbours.length };
});

const smoothPath = (points: Point[]): string =>
  points.reduce((path, point, index) => {
    if (index === 0) return `M${point.x} ${point.y}`;
    const previous = points[index - 1];
    const middle = (previous.x + point.x) / 2;
    return `${path}C${middle} ${previous.y} ${middle} ${point.y} ${point.x} ${point.y}`;
  }, '');

const linePath = smoothPath(averageLine);

@Component({
  selector: 'tsi-candle-chart',
  template: `
    <svg
      [attr.viewBox]="viewBox"
      preserveAspectRatio="none"
      role="img"
      aria-label="Gráfico de candles ilustrativo, sem dados reais"
    >
      <defs>
        <linearGradient id="candle-blue" x2="0" y2="1">
          <stop stop-color="#25a5ff" />
          <stop offset="1" stop-color="#0068ff" />
        </linearGradient>
        <linearGradient id="candle-cyan" x2="0" y2="1">
          <stop stop-color="#2df0ff" />
          <stop offset="1" stop-color="#009dff" />
        </linearGradient>
        <linearGradient id="candle-silver" x2="0" y2="1">
          <stop stop-color="#e6f1ff" />
          <stop offset="1" stop-color="#7d9cc4" />
        </linearGradient>
        <linearGradient id="average-area" x2="0" y2="1">
          <stop stop-color="#00a8ff" stop-opacity=".3" />
          <stop offset="1" stop-color="#00a8ff" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g class="grid">
        @for (y of rows; track y) {
          <line x1="0" [attr.x2]="width" [attr.y1]="y" [attr.y2]="y" />
        }
        @for (x of columns; track x) {
          <line [attr.x1]="x" [attr.x2]="x" y1="0" [attr.y2]="height" />
        }
      </g>
      <path class="area" [attr.d]="areaPath" />
      <path class="average" pathLength="1" [attr.d]="linePath" />
      <path class="pulse" pathLength="1" [attr.d]="linePath" />
      @for (candle of candles; track candle.x; let index = $index) {
        <g class="candle" [class]="candle.tone" [style.--index]="index">
          <rect class="hit" [attr.x]="candle.x - 8" y="0" width="16" [attr.height]="height" />
          <g class="mark">
            <line
              [attr.x1]="candle.x"
              [attr.x2]="candle.x"
              [attr.y1]="candle.high"
              [attr.y2]="candle.low"
            />
            <rect
              [attr.x]="candle.x - bodyWidth / 2"
              [attr.y]="candle.top"
              [attr.width]="bodyWidth"
              [attr.height]="candle.bottom - candle.top"
            />
          </g>
        </g>
      }
    </svg>
    <small>Ilustrativo</small>
  `,
  styleUrl: './candle-chart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandleChartComponent {
  protected readonly candles = ILLUSTRATIVE_CANDLES;
  protected readonly width = WIDTH;
  protected readonly height = HEIGHT;
  protected readonly bodyWidth = BODY_WIDTH;
  protected readonly viewBox = `-6 0 ${WIDTH + 6} ${HEIGHT}`;
  protected readonly rows = [8, 28, 48, 68, 88, 108];
  protected readonly columns = Array.from({ length: 21 }, (_, index) => index * 41.5);
  protected readonly linePath = linePath;
  protected readonly areaPath = `${linePath}V${HEIGHT}H${averageLine[0].x}Z`;
}
