import { resolveRouteMotion } from './route-motion';

describe('route motion', () => {
  it('fades between areas and slides between admin sections', () => {
    expect(resolveRouteMotion(undefined, 0)).toBe('fade');
    expect(resolveRouteMotion(2, undefined)).toBe('fade');
    expect(resolveRouteMotion(0, 3)).toBe('forward');
    expect(resolveRouteMotion(3, 1)).toBe('back');
  });
});
