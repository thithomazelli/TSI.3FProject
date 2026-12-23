import { ActivatedRouteSnapshot } from '@angular/router';

export type RouteMotion = 'fade' | 'forward' | 'back';

const SECTION_ORDER_KEY = 'sectionOrder';

const sectionOrder = (route: ActivatedRouteSnapshot): number | undefined => {
  let current = route;
  while (current.firstChild) current = current.firstChild;
  return current.data[SECTION_ORDER_KEY] as number | undefined;
};

export const resolveRouteMotion = (from?: number, to?: number): RouteMotion => {
  if (from === undefined || to === undefined) return 'fade';
  return to >= from ? 'forward' : 'back';
};

export const applyRouteMotion = (
  from: ActivatedRouteSnapshot,
  to: ActivatedRouteSnapshot,
): void => {
  document.documentElement.dataset['routeMotion'] = resolveRouteMotion(
    sectionOrder(from),
    sectionOrder(to),
  );
};
