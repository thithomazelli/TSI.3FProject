import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DiscordMessage } from '../../../core/models/interfaces/project.interfaces';
import { COMMUNITY_LABELS } from '../../../core/models/labels';
import { DiscordMessageRepository } from '../../../core/repositories/project.repositories';
import {
  brasiliaInputToIso,
  formatMessageDateTime,
  toBrasiliaInput,
} from '../../../core/utils/formatters';
import { CollectionConfig, CollectionEditorComponent } from '../collection-editor.component';
import { Field, FieldValues, notGreaterThan, toOptions } from '../forms/field';
import { FieldFormComponent } from '../forms/field-form.component';
import { SectionComponent } from '../section.component';
import { ProjectSection } from './project-section';

const FIELDS: readonly Field[] = [
  { key: 'membersActive', label: 'Membros ativos', type: 'number', min: 0 },
  { key: 'membersCapacity', label: 'Capacidade', type: 'number', min: 0, max: 1_000_000 },
  {
    key: 'communityType',
    label: 'Comunidade',
    type: 'select',
    options: toOptions(COMMUNITY_LABELS),
  },
];

const MESSAGES: CollectionConfig<DiscordMessage> = {
  noun: 'esta mensagem',
  addLabel: 'Nova mensagem',
  fields: [
    { key: 'content', label: 'Mensagem', type: 'text', maxLength: 120 },
    { key: 'sentAt', label: 'Data e hora (Brasília)', type: 'datetime-local' },
  ],
  defaults: () => ({ content: '', sentAt: toBrasiliaInput(new Date().toISOString()) }),
  toValues: ({ content, sentAt }) => ({ content, sentAt: toBrasiliaInput(sentAt) }),
  toChanges: ({ content, sentAt }) => ({
    content: String(content),
    sentAt: brasiliaInputToIso(String(sentAt)),
  }),
  title: ({ content }) => content,
  detail: ({ sentAt }) => formatMessageDateTime(sentAt),
};

@Component({
  selector: 'tsi-discord-section',
  imports: [SectionComponent, FieldFormComponent, CollectionEditorComponent],
  template: `
    <tsi-section
      heading="Discord"
      description="Membros e avisos. O painel mostra as 3 mensagens mais recentes."
    >
      <tsi-field-form
        [fields]="fields"
        [values]="values()"
        [groupValidator]="validator"
        [busy]="editor.busy()"
        (saved)="editor.saveProject($event)"
      />
      <tsi-collection-editor
        heading="Mensagens"
        [items]="data().messages"
        [config]="messages"
        [repository]="repository"
      />
    </tsi-section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiscordSectionComponent extends ProjectSection {
  protected readonly repository = inject(DiscordMessageRepository);
  protected readonly messages = MESSAGES;
  protected readonly fields = FIELDS;
  protected readonly validator = notGreaterThan(
    'membersActive',
    'membersCapacity',
    'Os membros ativos não podem passar da capacidade.',
  );
  protected readonly values = computed<FieldValues>(() => {
    const { membersActive, membersCapacity, communityType } = this.data().project;
    return { membersActive, membersCapacity, communityType };
  });
}
