import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const STROKE_ICONS = {
  target:
    'M12 2v5M12 17v5M2 12h5M17 12h5M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
  trend: 'M3 17l6-6 4 4 8-9M15 6h6v6',
  users:
    'M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM2 20c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2.5.8 4 2.6 4 5.5',
  chat: 'M3 5h12v8H8l-4 3.5V13H3ZM18 9h3v8h-1v3l-4-3h-5',
  chart: 'M4 20v-6M9 20v-9M14 20V8M19 20V4M2.5 20h19',
  files: 'M3 6h6l2 2.5h10V19H3ZM3 11h18',
  file: 'M6 2.5h8.5L19 7v14.5H6ZM14 2.5V7.5h5M9 12h7M9 16h7',
  calendar: 'M4 5h16v16H4ZM4 10h16M8 2.5V7M16 2.5V7',
  layers: 'M12 3l9 4.5-9 4.5-9-4.5ZM3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5',
  lock: 'M5 11h14v10H5ZM8 11V7a4 4 0 0 1 8 0v4M12 15v2.5',
  unlock: 'M5 11h14v10H5ZM8 11V7a4 4 0 0 1 7.5-2M12 15v2.5',
  timer: 'M12 6a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 10v4l2.5 1.5M9.5 2.5h5M12 2.5V6',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5.5h4',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  minus: 'M5 12h14',
  shield: 'M12 2.5l8 3V11c0 5-3.3 8.5-8 10.5C7.3 19.5 4 16 4 11V5.5ZM8.5 11.5l2.5 2.5 4.5-5',
  clipboard:
    'M8 4H4.5v17h15V4H16M8 2.5h8v4H8ZM7.5 11.5l1.3 1.3 2.2-2.6M13.5 11.5h3.5M7.5 16.5l1.3 1.3 2.2-2.6M13.5 16.5h3.5',
  download: 'M12 3v12M6.5 10l5.5 5.5 5.5-5.5M4 20.5h16',
  user: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM5.5 19c1-3 3.5-4 6.5-4s5.5 1 6.5 4',
  close: 'M5 5l14 14M19 5L5 19',
  previous: 'M15 4l-8 8 8 8',
  next: 'M9 4l8 8-8 8',
  up: 'M5 15l7-7 7 7',
  down: 'M5 9l7 7 7-7',
  edit: 'M4 20h4L20 8l-4-4L4 16ZM13.5 6.5l4 4',
  trash: 'M4 7h16M9 7V3.5h6V7M6.5 7l1 14h9l1-14M10 11v6M14 11v6',
  plus: 'M12 4v16M4 12h16',
  settings:
    'M3 7h10M19 7h2M3 17h2M11 17h10M16 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM8 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
} as const;

const FILL_ICONS = {
  discord:
    'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z',
} as const;

export type IconName = keyof typeof STROKE_ICONS | keyof typeof FILL_ICONS;

const isFillIcon = (name: IconName): name is keyof typeof FILL_ICONS => name in FILL_ICONS;

@Component({
  selector: 'tsi-icon',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" [class.filled]="filled()">
      <path [attr.d]="path()" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
      width: 1.25em;
      height: 1.25em;
    }

    svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .filled {
      fill: currentColor;
      stroke: none;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  protected readonly filled = computed(() => isFillIcon(this.name()));
  protected readonly path = computed(() => {
    const name = this.name();
    return isFillIcon(name) ? FILL_ICONS[name] : STROKE_ICONS[name];
  });
}
