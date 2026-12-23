import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { ValidatorFn } from '@angular/forms';
import { ProjectItem } from '../../core/models/interfaces/project.interfaces';
import {
  ItemChanges,
  ItemDraft,
  ProjectItemRepository,
} from '../../core/repositories/project.repositories';
import { IconComponent } from '../../shared/components/icon.component';
import { AdminEditorService } from './admin-editor.service';
import { FieldFormComponent } from './forms/field-form.component';
import { Field, FieldValues } from './forms/field';

export interface CollectionConfig<T extends ProjectItem> {
  noun: string;
  addLabel: string;
  fields: readonly Field[];
  defaults: () => FieldValues;
  toValues: (item: T) => FieldValues;
  toChanges: (values: FieldValues) => ItemChanges<T>;
  title: (item: T) => string;
  detail: (item: T) => string;
  validator?: ValidatorFn;
  reorder?: (sortOrder: number) => ItemChanges<T>;
}

const NEW_ITEM = 'new';

@Component({
  selector: 'tsi-collection-editor',
  imports: [FieldFormComponent, IconComponent],
  templateUrl: './collection-editor.component.html',
  styleUrl: './collection-editor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionEditorComponent<T extends ProjectItem> {
  readonly heading = input.required<string>();
  readonly items = input.required<T[]>();
  readonly config = input.required<CollectionConfig<T>>();
  readonly repository = input.required<ProjectItemRepository<T>>();

  protected readonly editor = inject(AdminEditorService);
  protected readonly NEW_ITEM = NEW_ITEM;
  protected readonly editingId = signal<string | null>(null);
  protected readonly deletingId = signal<string | null>(null);
  protected readonly editingValues = computed<FieldValues>(() => {
    const item = this.items().find(({ id }) => id === this.editingId());
    return item ? this.config().toValues(item) : this.config().defaults();
  });

  protected edit(id: string): void {
    this.deletingId.set(null);
    this.editingId.set(id);
  }

  protected async save(values: FieldValues): Promise<void> {
    const id = this.editingId();
    const { toChanges, reorder } = this.config();
    const changes = toChanges(values);
    const operation =
      id === NEW_ITEM
        ? () =>
            this.repository().create({
              ...changes,
              ...reorder?.(this.items().length),
              projectId: this.editor.projectId,
            } as unknown as ItemDraft<T>)
        : () => this.repository().update(id as string, changes);
    if (await this.editor.run(operation, 'Alterações salvas')) this.editingId.set(null);
  }

  protected async remove(id: string): Promise<void> {
    if (await this.editor.run(() => this.repository().delete(id), 'Item excluído')) {
      this.deletingId.set(null);
      if (this.editingId() === id) this.editingId.set(null);
    }
  }

  protected move(index: number, offset: 1 | -1): Promise<boolean> {
    const ordered = [...this.items()];
    [ordered[index], ordered[index + offset]] = [ordered[index + offset], ordered[index]];
    const { reorder } = this.config();
    if (!reorder) return Promise.resolve(false);
    return this.editor.run(
      () =>
        Promise.all(
          ordered
            .map((item, position) => ({ item, position }))
            .filter(({ item, position }) => item !== this.items()[position])
            .map(({ item, position }) => this.repository().update(item.id, reorder(position))),
        ),
      'Ordem atualizada',
    );
  }
}
