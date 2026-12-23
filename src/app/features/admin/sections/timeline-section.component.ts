import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PhaseStatus } from '../../../core/models/enums/project.enums';
import { TimelinePhase } from '../../../core/models/interfaces/project.interfaces';
import { PHASE_STATUS_LABELS } from '../../../core/models/labels';
import { TimelinePhaseRepository } from '../../../core/repositories/project.repositories';
import { formatDate, toBrasiliaIsoDate } from '../../../core/utils/formatters';
import { CollectionConfig, CollectionEditorComponent } from '../collection-editor.component';
import { notGreaterThan, toOptions } from '../forms/field';
import { SectionComponent } from '../section.component';
import { ProjectSection } from './project-section';

const PHASES: CollectionConfig<TimelinePhase> = {
  noun: 'esta fase',
  addLabel: 'Nova fase',
  fields: [
    { key: 'name', label: 'Nome', type: 'text', maxLength: 40 },
    { key: 'description', label: 'Descrição', type: 'text', maxLength: 60 },
    { key: 'startDate', label: 'Início', type: 'date' },
    { key: 'endDate', label: 'Fim', type: 'date' },
    { key: 'status', label: 'Status', type: 'select', options: toOptions(PHASE_STATUS_LABELS) },
  ],
  defaults: () => {
    const today = toBrasiliaIsoDate(new Date());
    return {
      name: '',
      description: '',
      startDate: today,
      endDate: today,
      status: PhaseStatus.Upcoming,
    };
  },
  toValues: ({ name, description, startDate, endDate, status }) => ({
    name,
    description,
    startDate,
    endDate,
    status,
  }),
  toChanges: (values) => values,
  title: ({ name, description }) => `${name} · ${description}`,
  detail: ({ startDate, endDate, status }) =>
    `${formatDate(startDate)} a ${formatDate(endDate)} · ${PHASE_STATUS_LABELS[status]}`,
  validator: notGreaterThan('startDate', 'endDate', 'O fim não pode ser antes do início.'),
  reorder: (sortOrder) => ({ sortOrder }),
};

@Component({
  selector: 'tsi-timeline-section',
  imports: [SectionComponent, CollectionEditorComponent],
  template: `
    <tsi-section
      heading="Linha do tempo"
      description="Fases do projeto. O painel fica melhor com até 4 fases."
    >
      <tsi-collection-editor
        heading="Fases"
        [items]="data().phases"
        [config]="phases"
        [repository]="repository"
      />
    </tsi-section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineSectionComponent extends ProjectSection {
  protected readonly repository = inject(TimelinePhaseRepository);
  protected readonly phases = PHASES;
}
