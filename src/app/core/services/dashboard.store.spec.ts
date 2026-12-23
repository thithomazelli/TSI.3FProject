import { TestBed } from '@angular/core/testing';
import {
  DiscordMessageRepository,
  PerformanceMetricRepository,
  PlanningTaskRepository,
  ProjectFileRepository,
  ProjectRepository,
  TimelinePhaseRepository,
} from '../repositories/project.repositories';
import { DashboardStore } from './dashboard.store';
import { LoggingService } from './logging.service';

describe('DashboardStore', () => {
  const getCurrent = jest.fn();
  let store: DashboardStore;

  beforeEach(() => {
    getCurrent.mockReset();
    const list = { list: () => Promise.resolve([]) };
    TestBed.configureTestingModule({
      providers: [
        { provide: ProjectRepository, useValue: { getCurrent } },
        { provide: PlanningTaskRepository, useValue: list },
        { provide: TimelinePhaseRepository, useValue: list },
        { provide: DiscordMessageRepository, useValue: list },
        { provide: PerformanceMetricRepository, useValue: list },
        { provide: ProjectFileRepository, useValue: list },
        { provide: LoggingService, useValue: { error: jest.fn() } },
      ],
    });
    store = TestBed.inject(DashboardStore);
  });

  it('exposes the loaded snapshot and latency', async () => {
    getCurrent.mockResolvedValue({ id: '1' });
    await store.load();
    expect(store.snapshot()?.project.id).toBe('1');
    expect(store.latency()).toBeGreaterThanOrEqual(0);
  });

  it('reports failure without inventing data', async () => {
    getCurrent.mockRejectedValue(new Error('offline'));
    await store.load();
    expect(store.snapshot()).toBeNull();
    expect(store.hasFailed()).toBe(true);
  });

  it('keeps the last data and marks it stale when a refresh fails', async () => {
    getCurrent.mockResolvedValueOnce({ id: '1' }).mockRejectedValueOnce(new Error('offline'));
    await store.load();
    await store.load();
    expect(store.snapshot()?.project.id).toBe('1');
    expect(store.hasFailed()).toBe(false);
    expect(store.isStale()).toBe(true);
    expect(store.latency()).toBeNull();
  });

  it('ignores a slow response that arrives after a newer one', async () => {
    let finishSlow: (value: unknown) => void = () => undefined;
    getCurrent
      .mockReturnValueOnce(new Promise((resolve) => (finishSlow = resolve)))
      .mockResolvedValueOnce({ id: 'new' });
    const slow = store.load();
    await store.load();
    finishSlow({ id: 'old' });
    await slow;
    expect(store.snapshot()?.project.id).toBe('new');
  });
});
