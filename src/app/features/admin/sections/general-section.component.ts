import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import {
  LEVEL_LABELS,
  MARKET_LABELS,
  PROJECT_ACCESS_LABELS,
  PROJECT_STATUS_LABELS,
} from '../../../core/models/labels';
import { Field, FieldValues, toOptions } from '../forms/field';
import { FieldFormComponent } from '../forms/field-form.component';
import { SectionComponent } from '../section.component';
import { ProjectSection } from './project-section';

const MAX_MOTTOS = 4;
const ISO_MONTH_LENGTH = 7;

const FIELDS: readonly Field[] = [
  { key: 'brand', label: 'Marca', type: 'text', maxLength: 40 },
  { key: 'name', label: 'Nome do projeto', type: 'text', maxLength: 40 },
  { key: 'status', label: 'Status', type: 'select', options: toOptions(PROJECT_STATUS_LABELS) },
  { key: 'referenceMonth', label: 'Mês de referência', type: 'month' },
  { key: 'startDate', label: 'Data de início', type: 'date' },
  { key: 'durationMonths', label: 'Duração em meses', type: 'number', min: 1, max: 60 },
  { key: 'accessType', label: 'Acesso', type: 'select', options: toOptions(PROJECT_ACCESS_LABELS) },
  { key: 'marketStatus', label: 'Mercado', type: 'select', options: toOptions(MARKET_LABELS) },
  { key: 'liquidity', label: 'Liquidez', type: 'select', options: toOptions(LEVEL_LABELS) },
  { key: 'volatility', label: 'Volatilidade', type: 'select', options: toOptions(LEVEL_LABELS) },
  {
    key: 'mottos',
    label: 'Lemas do rodapé',
    type: 'text',
    optional: true,
    maxLength: 80,
    hint: 'Até 4, separados por vírgula.',
  },
];

@Component({
  selector: 'tsi-general-section',
  imports: [SectionComponent, FieldFormComponent],
  template: `
    <tsi-section heading="Geral" description="Cabeçalho, informações do projeto e rodapé.">
      <tsi-field-form
        [fields]="fields"
        [values]="values()"
        [busy]="editor.busy()"
        (saved)="save($event)"
      />
    </tsi-section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GeneralSectionComponent extends ProjectSection {
  protected readonly fields = FIELDS;
  protected readonly values = computed<FieldValues>(() => {
    const { project } = this.data();
    return {
      brand: project.brand,
      name: project.name,
      status: project.status,
      referenceMonth: project.referenceMonth.slice(0, ISO_MONTH_LENGTH),
      startDate: project.startDate,
      durationMonths: project.durationMonths,
      accessType: project.accessType,
      marketStatus: project.marketStatus,
      liquidity: project.liquidity,
      volatility: project.volatility,
      mottos: project.mottos.join(', '),
    };
  });

  protected save(values: FieldValues): Promise<boolean> {
    return this.editor.saveProject({
      ...values,
      referenceMonth: `${values['referenceMonth']}-01`,
      mottos: String(values['mottos'] ?? '')
        .split(',')
        .map((motto) => motto.trim())
        .filter(Boolean)
        .slice(0, MAX_MOTTOS),
    });
  }
}
