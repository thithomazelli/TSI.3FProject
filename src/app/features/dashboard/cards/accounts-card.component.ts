import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project } from '../../../core/models/interfaces/project.interfaces';
import { percentageOf } from '../../../core/utils/progress';
import { CountUpComponent } from '../../../shared/components/count-up.component';
import { IconComponent } from '../../../shared/components/icon.component';
import { ProgressBarComponent } from '../../../shared/components/progress-bar.component';
import { RingGaugeComponent } from '../charts/ring-gauge.component';
import { PanelCardComponent } from '../panel-card.component';

@Component({
  selector: 'tsi-accounts-card',
  imports: [
    PanelCardComponent,
    IconComponent,
    CountUpComponent,
    ProgressBarComponent,
    RingGaugeComponent,
  ],
  template: `
    <tsi-panel-card cardId="accounts" icon="users" heading="Criação Betfair" accent="Alunos">
      <div class="layout">
        <tsi-icon class="clipboard" name="clipboard" />
        <p class="headline">
          <strong>
            <tsi-count-up [value]="project().accountsCreated" />
            <i>/</i>
            <tsi-count-up [value]="project().accountsTarget" />
          </strong>
          Contas pendentes de criação
        </p>
        <div class="summary">
          <tsi-ring-gauge caption="Ativos" [value]="activeShare()" />
          <p>
            Total de contas <b>{{ project().accountsCreated }} / {{ project().accountsTarget }}</b>
          </p>
          <tsi-progress-bar label="Contas criadas" [value]="createdShare()" />
        </div>
      </div>
    </tsi-panel-card>
  `,
  styles: `
    :host {
      display: block;
      min-height: 0;
    }

    .layout {
      display: flex;
      flex: 1;
      align-items: center;
      gap: 1.1rem;
      min-height: 0;
    }

    .clipboard {
      margin-left: 0.6rem;
      color: #3fd6f5;
      font-size: 5rem;
      filter: drop-shadow(0 0 0.8rem rgb(0 190 255 / 45%));
      animation: float 5s ease-in-out infinite;
    }

    .headline {
      display: grid;
      flex: 1;
      justify-items: center;
      gap: 0.4rem;
      font-size: 1.05rem;
      text-align: center;
      text-transform: uppercase;
    }

    .headline strong {
      color: var(--color-cyan);
      font: 700 4.1rem/1 var(--font-display);
      letter-spacing: 0.02em;
      text-shadow: 0 0 1.6rem rgb(0 225 254 / 55%);
    }

    .headline i {
      margin: 0 0.15em;
      color: var(--color-text);
      font-style: normal;
    }

    .summary {
      display: grid;
      gap: 0.35rem;
      width: 10rem;
      margin-top: -1.2rem;
      padding-left: 1.4rem;
      border-left: 1px solid rgb(90 140 190 / 45%);
      font-size: 0.9rem;
      text-transform: uppercase;
    }

    tsi-ring-gauge {
      justify-self: center;
    }

    b {
      display: block;
      font-weight: 600;
    }

    tsi-progress-bar {
      --thickness: 0.55rem;
    }

    @keyframes float {
      50% {
        transform: translateY(-0.35rem);
      }
    }

    @media (max-width: 640px) {
      .layout {
        flex-wrap: wrap;
        justify-content: center;
        padding-top: 1rem;
      }

      .clipboard {
        display: none;
      }

      .headline {
        flex-basis: 100%;
      }

      .summary {
        width: 14rem;
        margin: 0;
        padding: 0;
        border: 0;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountsCardComponent {
  readonly project = input.required<Project>();
  protected readonly activeShare = computed(() =>
    percentageOf(this.project().accountsActive, this.project().accountsTarget),
  );
  protected readonly createdShare = computed(() =>
    percentageOf(this.project().accountsCreated, this.project().accountsTarget),
  );
}
