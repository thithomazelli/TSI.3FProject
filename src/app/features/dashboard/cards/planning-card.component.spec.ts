import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccessType, ProjectStage, TaskStatus } from '../../../core/models/enums/project.enums';
import { PlanningTask, Project } from '../../../core/models/interfaces/project.interfaces';
import { FocusStore } from '../focus.store';
import { PlanningCardComponent } from './planning-card.component';

const createProject = (currentStage: ProjectStage): Project =>
  ({
    name: '3F',
    startDate: '2027-01-15',
    durationMonths: 3,
    accessType: AccessType.Closed,
    progressOverride: null,
    currentStage,
  }) as Project;

const createTask = (title: string, stage: ProjectStage): PlanningTask => ({
  id: title,
  projectId: 'p',
  title,
  stage,
  dueDate: '2026-12-14',
  status: TaskStatus.Pending,
  isHighlighted: false,
  sortOrder: 0,
});

describe('PlanningCardComponent', () => {
  let fixture: ComponentFixture<PlanningCardComponent>;
  const element = (): HTMLElement => fixture.nativeElement;
  const titles = (): (string | null)[] =>
    [...element().querySelectorAll('.tasks:not(.leaving) .title')].map((node) => node.textContent);
  const setProject = async (stage: ProjectStage): Promise<void> => {
    fixture.componentRef.setInput('project', createProject(stage));
    await fixture.whenStable();
  };
  const click = async (index: number): Promise<void> => {
    element().querySelectorAll<HTMLButtonElement>('.stages button')[index].click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [FocusStore] });
    fixture = TestBed.createComponent(PlanningCardComponent);
    fixture.componentRef.setInput('tasks', [
      createTask('a', ProjectStage.Strategy),
      createTask('b', ProjectStage.Analysis),
    ]);
    await setProject(ProjectStage.Analysis);
  });

  it('opens on the current stage', () => expect(titles()).toEqual(['b']));

  it('shows the tasks of the clicked stage', async () => {
    await click(0);
    expect(titles()).toEqual(['a']);
    await click(2);
    expect(titles()).toEqual([]);
    expect(element().textContent).toContain('Nenhuma tarefa nesta etapa');
  });

  it('keeps the selection when data refreshes and follows a new current stage', async () => {
    await click(0);
    await setProject(ProjectStage.Analysis);
    expect(titles()).toEqual(['a']);
    await setProject(ProjectStage.Execution);
    expect(titles()).toEqual([]);
  });
});
