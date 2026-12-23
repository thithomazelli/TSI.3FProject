import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectFile } from '../../../core/models/interfaces/project.interfaces';
import { formatFileSize } from '../../../core/utils/formatters';
import { IconComponent } from '../../../shared/components/icon.component';
import { PanelCardComponent } from '../panel-card.component';

@Component({
  selector: 'tsi-files-card',
  imports: [PanelCardComponent, IconComponent],
  template: `
    <tsi-panel-card cardId="files" icon="files" heading="Arquivos">
      <ul>
        @for (file of files(); track file.id) {
          <li>
            <tsi-icon class="document" name="file" />
            <p>
              <span>{{ file.name }}</span>
              <small>{{ formatFileSize(file.sizeBytes) }}</small>
            </p>
            @if (file.url) {
              <a
                target="_blank"
                rel="noopener noreferrer"
                [href]="file.url"
                [title]="'Abrir ' + file.name"
                [attr.aria-label]="'Abrir ' + file.name"
                ><tsi-icon name="download"
              /></a>
            } @else {
              <span class="unavailable" title="Arquivo ainda não disponível">
                <tsi-icon name="download" />
                <span class="visually-hidden">Arquivo ainda não disponível</span>
              </span>
            }
          </li>
        } @empty {
          <li>Nenhum arquivo cadastrado</li>
        }
      </ul>
    </tsi-panel-card>
  `,
  styles: `
    :host {
      display: block;
      min-height: 0;
    }

    ul {
      flex: 1;
      min-height: 0;
      margin-top: 0.3rem;
      overflow: hidden auto;
      scrollbar-width: thin;
      scrollbar-color: var(--color-border) transparent;
    }

    li {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      min-height: 2.25rem;
      padding: 0 0.3rem;
      border-radius: 0.4rem;
      transition: background 0.2s;
    }

    li:hover {
      background: rgb(0 140 255 / 12%);
    }

    li + li {
      border-top: 1px solid rgb(120 160 200 / 22%);
    }

    .document {
      font-size: 1.3rem;
    }

    p {
      flex: 1;
      min-width: 0;
      line-height: 1.15;
    }

    p span {
      display: block;
      overflow: hidden;
      font-size: 0.88rem;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    small {
      color: var(--color-text-muted);
      font-size: 0.75rem;
    }

    a,
    .unavailable {
      display: grid;
      place-items: center;
      width: 2rem;
      height: 2rem;
      border-radius: 0.4rem;
      font-size: 1.05rem;
    }

    a {
      color: var(--color-cyan);
      transition: transform 0.3s var(--ease-out);
    }

    a:hover {
      transform: translateY(0.2rem);
    }

    .unavailable {
      color: #4e6885;
      cursor: not-allowed;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilesCardComponent {
  readonly files = input.required<ProjectFile[]>();
  protected readonly formatFileSize = formatFileSize;
}
