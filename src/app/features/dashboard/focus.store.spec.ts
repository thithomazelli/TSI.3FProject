import { FocusStore } from './focus.store';

describe('FocusStore', () => {
  it('wraps around while tracking the slide direction', () => {
    const store = new FocusStore();
    store.open('planning');
    store.previous();
    expect(store.activeCard()).toBe('files');
    expect(store.direction()).toBe('back');
    store.next();
    expect(store.activeCard()).toBe('planning');
    expect(store.direction()).toBe('forward');
  });

  it('slides towards the chosen card', () => {
    const store = new FocusStore();
    store.open('discord');
    store.goTo('timeline');
    expect(store.direction()).toBe('back');
    store.goTo('files');
    expect(store.direction()).toBe('forward');
    expect(store.position()).toBe(6);
  });
});
