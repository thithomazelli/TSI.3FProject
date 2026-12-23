import { TaskStatus } from '../models/enums/project.enums';
import { PlanningTask } from '../models/interfaces/project.interfaces';

const FULL_PERCENTAGE = 100;

export const percentageOf = (value: number, total: number): number =>
  total > 0
    ? Math.min(FULL_PERCENTAGE, Math.max(0, Math.round((value / total) * FULL_PERCENTAGE)))
    : 0;

export const planningProgress = (tasks: PlanningTask[], override: number | null): number =>
  override ??
  percentageOf(tasks.filter((task) => task.status === TaskStatus.Done).length, tasks.length);

const toUtcDay = (isoDate: string): Date => new Date(`${isoDate}T00:00:00Z`);

export const addMonths = (isoDate: string, months: number): Date => {
  const start = toUtcDay(isoDate);
  const lastDayOfTarget = new Date(
    Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + months + 1, 0),
  ).getUTCDate();
  return new Date(
    Date.UTC(
      start.getUTCFullYear(),
      start.getUTCMonth() + months,
      Math.min(start.getUTCDate(), lastDayOfTarget),
    ),
  );
};

export const elapsedProgress = (startDate: string, months: number, today: string): number => {
  const start = toUtcDay(startDate).getTime();
  const end = addMonths(startDate, months).getTime();
  return percentageOf(toUtcDay(today).getTime() - start, end - start);
};
