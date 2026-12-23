import { ProjectStage, TaskStatus } from '../models/enums/project.enums';
import { PlanningTask } from '../models/interfaces/project.interfaces';
import { addMonths, elapsedProgress, percentageOf, planningProgress } from './progress';

const task = (status: TaskStatus): PlanningTask => ({
  id: status,
  projectId: 'p',
  title: 't',
  stage: ProjectStage.Strategy,
  dueDate: '2026-12-14',
  isHighlighted: false,
  sortOrder: 0,
  status,
});

describe('progress', () => {
  it('returns zero when there is no total', () => expect(percentageOf(3, 0)).toBe(0));

  it('keeps percentages between 0 and 100', () => {
    expect(percentageOf(28, 50)).toBe(56);
    expect(percentageOf(-5, 50)).toBe(0);
    expect(percentageOf(80, 50)).toBe(100);
  });

  it('derives planning progress from done tasks unless overridden', () => {
    const tasks = [task(TaskStatus.Done), task(TaskStatus.Pending)];
    expect(planningProgress(tasks, null)).toBe(50);
    expect(planningProgress(tasks, 45)).toBe(45);
    expect(planningProgress(tasks, 0)).toBe(0);
    expect(planningProgress([], null)).toBe(0);
  });

  it('clamps month addition to the last day of shorter months', () => {
    expect(addMonths('2027-01-31', 1).toISOString().slice(0, 10)).toBe('2027-02-28');
    expect(addMonths('2027-11-15', 3).toISOString().slice(0, 10)).toBe('2028-02-15');
  });

  it('measures elapsed project time', () => {
    expect(elapsedProgress('2027-01-15', 3, '2026-12-23')).toBe(0);
    expect(elapsedProgress('2027-01-15', 3, '2027-03-01')).toBe(50);
    expect(elapsedProgress('2027-01-15', 3, '2027-08-01')).toBe(100);
  });
});
