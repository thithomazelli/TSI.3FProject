import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DashboardStore } from '../../core/services/dashboard.store';
import { IconComponent, IconName } from '../../shared/components/icon.component';

interface AdminLink {
  path: string;
  label: string;
  icon: IconName;
}

const LINKS: readonly AdminLink[] = [
  { path: 'general', label: 'Geral', icon: 'settings' },
  { path: 'planning', label: 'Planejamento', icon: 'target' },
  { path: 'timeline', label: 'Linha do tempo', icon: 'trend' },
  { path: 'accounts', label: 'Contas Betfair', icon: 'users' },
  { path: 'discord', label: 'Discord', icon: 'chat' },
  { path: 'performance', label: 'Desempenho', icon: 'chart' },
  { path: 'files', label: 'Arquivos', icon: 'files' },
];

@Component({
  selector: 'tsi-admin-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, IconComponent],
  template: `
    <aside>
      <p class="brand">Projeto 3F <span>Administração</span></p>
      <nav aria-label="Seções da administração">
        @for (link of links; track link.path) {
          <a [routerLink]="link.path" routerLinkActive="active" ariaCurrentWhenActive="page">
            <tsi-icon [name]="link.icon" />{{ link.label }}
          </a>
        }
      </nav>
      <a class="panel-link" routerLink="/"><tsi-icon name="previous" />Ver painel</a>
    </aside>
    <main>
      @if (store.snapshot()) {
        <router-outlet />
      } @else if (store.hasFailed()) {
        <section role="alert">
          <h1>Dados indisponíveis</h1>
          <p>Não foi possível acessar o banco de dados.</p>
          <button type="button" (click)="store.load()">Tentar novamente</button>
        </section>
      } @else {
        <p role="status">Carregando…</p>
      }
    </main>
  `,
  styleUrl: './admin-shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminShellComponent {
  protected readonly store = inject(DashboardStore);
  protected readonly links = LINKS;

  constructor() {
    void this.store.load();
  }
}
