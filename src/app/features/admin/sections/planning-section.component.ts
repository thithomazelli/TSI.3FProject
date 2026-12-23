import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ProjectStage, TaskStatus } from '../../../core/models/enums/project.enums';
import { PlanningTask } from '../../../core/models/interfaces/project.interfaces';
import { STAGE_LABELS, TASK_STATUS_LABELS } from '../../../core/models/labels';
import { PlanningTaskRepository } from '../../../core/repositories/project.repositories';
import { formatDate, toBrasiliaIsoDate } from '../../../core/utils/formatters';
import { planningProgress } from '../../../core/utils/progress';
import { CollectionConfig, CollectionEditorComponent } from '../collection-editor.component';
import { Field, FieldValues, toOptions } from '../forms/field';
import { FieldFormComponent } from '../forms/field-form.component';
import { SectionComponent } from '../section.component';
import { ProjectSection } from './project-section';

const taskConfig = (defaultStage: ProjectStage): CollectionConfig<PlanningTask> => ({
  noun: 'esta tarefa',
  addLabel: 'Nova tarefa',
  fields: [
    { key: 'title', label: 'Tarefa', type: 'text', maxLength: 120 },
    { key: 'stage', label: 'Etapa', type: 'select', options: toOptions(STAGE_LABELS) },
    { key: 'dueDate', label: 'Data', type: 'date' },
    { key: 'status', label: 'Status', type: 'select', options: toOptions(TASK_STATUS_LABELS) },
    { key: 'isHighlighted', label: 'Destacar data em amarelo', type: 'checkbox' },
  ],
  defaults: () => ({
    title: '',
    stage: defaultStage,
    dueDate: toBrasiliaIsoDate(new Date()),
    status: TaskStatus.NotStarted,
    isHighlighted: false,
  }),
  toValues: ({ title, stage, dueDate, status, isHighlighted }) => ({
    title,
    stage,
    dueDate,
    status,
    isHighlighted,
  }),
  toChanges: (values) => values,
  title: ({ title }) => title,
  detail: ({ stage, dueDate, status }) =>
    `${STAGE_LABELS[stage]} · ${formatDate(dueDate)} · ${TASK_STATUS_LABELS[status]}`,
  reorder: (sortOrder) => ({ sortOrder }),
});

@Component({
  selector: 'tsi-planning-section',
  imports: [SectionComponent, FieldFormComponent, CollectionEditorComponent],
  template: `
    <tsi-section heading="Planejamento" description="Etapa atual, progresso e checklist.">
      <tsi-field-form
        [fields]="fields()"
        [values]="values()"
        [busy]="editor.busy()"
        (saved)="editor.saveProject($event)"
      />
      <tsi-collection-editor
        heading="Checklist"
        [items]="data().tasks"
        [config]="tasks()"
        [repository]="repository"
      />
    </tsi-section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlanningSectionComponent extends ProjectSection {
  protected readonly repository = inject(PlanningTaskRepository);
  private readonly currentStage = computed(() => this.data().project.currentStage);
  protected readonly tasks = computed(() => taskConfig(this.currentStage()));
  protected readonly fields = computed<Field[]>(() => [
    {
      key: 'currentStage',
      label: 'Etapa atual',
      type: 'select',
      options: toOptions(STAGE_LABELS),
    },
    {
      key: 'progressOverride',
      label: 'Progresso manual (%)',
      type: 'number',
      optional: true,
      min: 0,
      max: 100,
      hint: `Vazio usa o cálculo automático: ${planningProgress(this.data().tasks, null)}%.`,
    },
  ]);
  protected readonly values = computed<FieldValues>(() => ({
    currentStage: this.data().project.currentStage,
    progressOverride: this.data().project.progressOverride,
  }));
}
