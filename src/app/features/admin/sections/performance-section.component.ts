import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { PerformanceMetric } from '../../../core/models/interfaces/project.interfaces';
import { PerformanceMetricRepository } from '../../../core/repositories/project.repositories';
import { PerformanceBarsComponent } from '../../dashboard/charts/performance-bars.component';
import { CollectionConfig, CollectionEditorComponent } from '../collection-editor.component';
import { Field, FieldValues } from '../forms/field';
import { FieldFormComponent } from '../forms/field-form.component';
import { SectionComponent } from '../section.component';
import { ProjectSection } from './project-section';

const BAR_COUNT = 6;
const FULL_PERCENTAGE = 100;
const ROUNDING_TOLERANCE = 0.01;

const BAR_FIELDS: readonly Field[] = Array.from({ length: BAR_COUNT }, (_, index) => ({
  key: `bar${index}`,
  label: `Barra ${index + 1}`,
  type: 'range',
  min: 0,
  max: 100,
}));

const toBars = (values: FieldValues): number[] =>
  BAR_FIELDS.map(({ key }) => Number(values[key] ?? 0));

const METRICS: CollectionConfig<PerformanceMetric> = {
  noun: 'este indicador',
  addLabel: 'Novo indicador',
  fields: [
    { key: 'label', label: 'Nome', type: 'text', maxLength: 30 },
    { key: 'percentage', label: 'Percentual', type: 'number', min: 0, max: 100, step: 'any' },
  ],
  defaults: () => ({ label: '', percentage: 0 }),
  toValues: ({ label, percentage }) => ({ label, percentage }),
  toChanges: (values) => values,
  title: ({ label }) => label,
  detail: ({ percentage }) => `${percentage}%`,
  reorder: (sortOrder) => ({ sortOrder }),
};

@Component({
  selector: 'tsi-performance-section',
  imports: [
    SectionComponent,
    FieldFormComponent,
    CollectionEditorComponent,
    PerformanceBarsComponent,
  ],
  template: `
    <tsi-section
      heading="Desempenho"
      description="Mova os controles e veja o gráfico mudar na hora."
    >
      <div class="preview"><tsi-performance-bars [values]="preview()" /></div>
      <tsi-field-form
        submitLabel="Salvar gráfico"
        [fields]="fields"
        [values]="values()"
        [busy]="editor.busy()"
        (changed)="draft.set($event)"
        (saved)="save($event)"
      />
      <tsi-collection-editor
        heading="Indicadores"
        [items]="data().metrics"
        [config]="metrics"
        [repository]="repository"
      />
      @if (!sumsToFull()) {
        <p class="warning" role="status">
          A soma dos indicadores é {{ total() }}%. O esperado é 100%.
        </p>
      }
    </tsi-section>
  `,
  styles: `
    .preview {
      height: 13rem;
      padding: 2.4rem 1.4rem 1.2rem;
      border: 1px solid #1f4a78;
      border-radius: 1rem;
      background: #020b17;
    }

    tsi-performance-bars {
      height: 100%;
    }

    .warning {
      color: var(--color-warning);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerformanceSectionComponent extends ProjectSection {
  protected readonly repository = inject(PerformanceMetricRepository);
  protected readonly metrics = METRICS;
  protected readonly fields = BAR_FIELDS;
  protected readonly draft = signal<FieldValues | null>(null);
  protected readonly values = computed<FieldValues>(() =>
    Object.fromEntries(
      BAR_FIELDS.map(({ key }, index) => [key, this.data().project.performanceBars[index] ?? 0]),
    ),
  );
  protected readonly preview = computed(() => toBars(this.draft() ?? this.values()));
  protected readonly total = computed(
    () =>
      Math.round(
        this.data().metrics.reduce((sum, { percentage }) => sum + percentage, 0) * FULL_PERCENTAGE,
      ) / FULL_PERCENTAGE,
  );
  protected readonly sumsToFull = computed(
    () => Math.abs(this.total() - FULL_PERCENTAGE) < ROUNDING_TOLERANCE,
  );

  protected save(values: FieldValues): Promise<boolean> {
    return this.editor.saveProject({ performanceBars: toBars(values) });
  }
}
