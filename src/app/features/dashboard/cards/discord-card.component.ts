import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DiscordMessage, Project } from '../../../core/models/interfaces/project.interfaces';
import { COMMUNITY_LABELS } from '../../../core/models/labels';
import { formatMessageDateTime, formatMessageTime } from '../../../core/utils/formatters';
import { percentageOf } from '../../../core/utils/progress';
import { CountUpComponent } from '../../../shared/components/count-up.component';
import { IconComponent } from '../../../shared/components/icon.component';
import { ProgressBarComponent } from '../../../shared/components/progress-bar.component';
import { PanelCardComponent } from '../panel-card.component';

const VISIBLE_MESSAGES = 3;

@Component({
  selector: 'tsi-discord-card',
  imports: [PanelCardComponent, IconComponent, CountUpComponent, ProgressBarComponent],
  template: `
    <tsi-panel-card
      cardId="discord"
      icon="chat"
      heading="Acesso exclusivo"
      accent="Discord"
      [stacked]="true"
    >
      <div class="layout">
        <span class="logo"><tsi-icon name="discord" /></span>
        <ul>
          @for (message of latestMessages(); track message.id; let index = $index) {
            <li [style.--index]="index" [title]="formatMessageDateTime(message.sentAt)">
              <i></i>
              <span>{{ message.content }}</span>
              <time [attr.datetime]="message.sentAt">{{ formatMessageTime(message.sentAt) }}</time>
            </li>
          } @empty {
            <li><span>Nenhuma mensagem</span></li>
          }
        </ul>
        <p class="seal"><tsi-icon name="shield" />{{ communityLabel() }}<b>////</b></p>
      </div>
      <p class="members">
        Membros ativos
        <b><tsi-count-up [value]="project().membersActive" /> / {{ project().membersCapacity }}</b>
      </p>
      <tsi-progress-bar label="Membros ativos" [value]="membersShare()" />
    </tsi-panel-card>
  `,
  styles: `
    :host {
      display: block;
      min-height: 0;
    }

    .layout {
      display: grid;
      flex: 1;
      grid-template-columns: 6.8rem 1fr 7.7rem;
      gap: 0.8rem;
      min-height: 0;
      margin-top: 0.4rem;
    }

    .logo,
    .seal {
      display: grid;
      place-items: center;
      border: 1px solid #2c4159;
      border-radius: 0.8rem;
      background: linear-gradient(#071627, #020b16);
    }

    .logo {
      color: #dfe8ff;
      font-size: 3.5rem;
      transition: color 0.3s;
    }

    .logo:hover {
      color: #8ea1ff;
    }

    ul {
      display: grid;
      grid-auto-rows: minmax(0, 1fr);
      gap: 0.35rem;
    }

    li {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      min-width: 0;
      padding: 0 0.7rem 0 0.5rem;
      border: 1px solid #10263f;
      border-radius: 0.5rem;
      background: linear-gradient(90deg, #0c2138, #061220);
      font-size: 0.84rem;
      animation: message-in 0.6s calc(0.8s + var(--index) * 110ms) var(--ease-out) backwards;
      transition: border-color 0.2s;
    }

    li:hover {
      border-color: #2c86cf;
    }

    li i {
      flex: none;
      width: 1.1rem;
      height: 1.1rem;
      border-radius: 50%;
      background: radial-gradient(circle, #28b0ff, #0a78f0);
      box-shadow: 0 0 0.7rem rgb(0 140 255 / 60%);
    }

    li span {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .seal {
      align-content: center;
      gap: 0.15rem;
      border-radius: 1.2rem;
      line-height: 1.2;
      text-align: center;
      text-transform: uppercase;
    }

    .seal tsi-icon {
      color: #1f97ff;
      font-size: 1.5rem;
      filter: drop-shadow(0 0 0.5rem rgb(0 130 255 / 70%));
    }

    .seal b {
      color: var(--color-cyan);
      line-height: 0.9;
    }

    .members {
      margin: 0.4rem 0 0.25rem;
      font-size: 0.9rem;
      text-transform: uppercase;
    }

    .members b {
      color: #2ee6f0;
      font-weight: 600;
    }

    tsi-progress-bar {
      --thickness: 0.55rem;
    }

    @keyframes message-in {
      from {
        opacity: 0;
        transform: translateX(1.5rem);
      }
    }

    @media (max-width: 1279px) {
      li {
        min-height: 2.4rem;
      }
    }

    @media (max-width: 640px) {
      .layout {
        grid-template-columns: 1fr 1fr;
      }

      ul {
        grid-row: 1;
        grid-column: 1 / -1;
      }

      .logo,
      .seal {
        min-height: 6rem;
      }

      li span {
        padding: 0.4rem 0;
        white-space: normal;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiscordCardComponent {
  readonly project = input.required<Project>();
  readonly messages = input.required<DiscordMessage[]>();

  protected readonly formatMessageTime = formatMessageTime;
  protected readonly formatMessageDateTime = formatMessageDateTime;
  protected readonly latestMessages = computed(() => this.messages().slice(0, VISIBLE_MESSAGES));
  protected readonly communityLabel = computed(
    () => COMMUNITY_LABELS[this.project().communityType],
  );
  protected readonly membersShare = computed(() =>
    percentageOf(this.project().membersActive, this.project().membersCapacity),
  );
}
