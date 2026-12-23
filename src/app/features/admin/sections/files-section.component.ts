import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectFile } from '../../../core/models/interfaces/project.interfaces';
import { ProjectFileRepository } from '../../../core/repositories/project.repositories';
import { BYTES_PER_MEGABYTE, formatFileSize } from '../../../core/utils/formatters';
import { CollectionConfig, CollectionEditorComponent } from '../collection-editor.component';
import { SectionComponent } from '../section.component';
import { ProjectSection } from './project-section';

const SIZE_DECIMALS = 2;

const FILES: CollectionConfig<ProjectFile> = {
  noun: 'este arquivo',
  addLabel: 'Novo arquivo',
  fields: [
    { key: 'name', label: 'Nome', type: 'text', maxLength: 80 },
    { key: 'megabytes', label: 'Tamanho em MB', type: 'number', min: 0, step: 'any' },
    {
      key: 'url',
      label: 'Link',
      type: 'url',
      optional: true,
      maxLength: 2000,
      hint: 'Opcional. Sem link, o download fica desabilitado.',
    },
  ],
  defaults: () => ({ name: '', megabytes: null, url: null }),
  toValues: ({ name, sizeBytes, url }) => ({
    name,
    megabytes: Number((sizeBytes / BYTES_PER_MEGABYTE).toFixed(SIZE_DECIMALS)),
    url,
  }),
  toChanges: ({ name, megabytes, url }) => ({
    name: String(name),
    sizeBytes: Math.round(Number(megabytes) * BYTES_PER_MEGABYTE),
    url: url === null ? null : String(url),
  }),
  title: ({ name }) => name,
  detail: ({ sizeBytes, url }) => `${formatFileSize(sizeBytes)} · ${url ? 'Com link' : 'Sem link'}`,
  reorder: (sortOrder) => ({ sortOrder }),
};

@Component({
  selector: 'tsi-files-section',
  imports: [SectionComponent, CollectionEditorComponent],
  template: `
    <tsi-section
      heading="Arquivos"
      description="Use links públicos, como os do Google Drive. Qualquer visitante pode abri-los."
    >
      <tsi-collection-editor
        heading="Lista de arquivos"
        [items]="data().files"
        [config]="files"
        [repository]="repository"
      />
    </tsi-section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilesSectionComponent extends ProjectSection {
  protected readonly repository = inject(ProjectFileRepository);
  protected readonly files = FILES;
}
