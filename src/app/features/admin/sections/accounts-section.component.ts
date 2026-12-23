import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { Validators } from '@angular/forms';
import { Field, FieldValues, notGreaterThan } from '../forms/field';
import { FieldFormComponent } from '../forms/field-form.component';
import { SectionComponent } from '../section.component';
import { ProjectSection } from './project-section';

const FIELDS: readonly Field[] = [
  { key: 'accountsTarget', label: 'Meta de contas', type: 'number', min: 0, max: 100_000 },
  { key: 'accountsCreated', label: 'Contas criadas', type: 'number', min: 0 },
  { key: 'accountsActive', label: 'Contas ativas', type: 'number', min: 0 },
];

@Component({
  selector: 'tsi-accounts-section',
  imports: [SectionComponent, FieldFormComponent],
  template: `
    <tsi-section
      heading="Contas Betfair"
      description="Somente totais. Não registre nomes, documentos ou credenciais de alunos."
    >
      <tsi-field-form
        [fields]="fields"
        [values]="values()"
        [groupValidator]="validator"
        [busy]="editor.busy()"
        (saved)="editor.saveProject($event)"
      />
    </tsi-section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountsSectionComponent extends ProjectSection {
  protected readonly fields = FIELDS;
  protected readonly validator = Validators.compose([
    notGreaterThan(
      'accountsActive',
      'accountsCreated',
      'As contas ativas não podem passar das criadas.',
    ),
    notGreaterThan(
      'accountsCreated',
      'accountsTarget',
      'As contas criadas não podem passar da meta.',
    ),
  ])!;
  protected readonly values = computed<FieldValues>(() => {
    const { accountsTarget, accountsCreated, accountsActive } = this.data().project;
    return { accountsTarget, accountsCreated, accountsActive };
  });
}
