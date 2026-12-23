import { Injectable, computed, signal } from '@angular/core';

export type CardId = 'planning' | 'timeline' | 'accounts' | 'discord' | 'performance' | 'files';
export type SlideDirection = 'forward' | 'back';

export interface CardLink {
  id: CardId;
  label: string;
}

export const CARD_LINKS: readonly CardLink[] = [
  { id: 'planning', label: 'Planejamento' },
  { id: 'timeline', label: 'Linha do tempo' },
  { id: 'accounts', label: 'Contas' },
  { id: 'discord', label: 'Discord' },
  { id: 'performance', label: 'Desempenho' },
  { id: 'files', label: 'Arquivos' },
];

const indexOf = (id: CardId): number => CARD_LINKS.findIndex((link) => link.id === id);

@Injectable()
export class FocusStore {
  private readonly active = signal<CardId>('planning');
  private readonly opened = signal(false);
  private readonly slideDirection = signal<SlideDirection>('forward');

  readonly activeCard = this.active.asReadonly();
  readonly isOpen = this.opened.asReadonly();
  readonly direction = this.slideDirection.asReadonly();
  readonly position = computed(() => indexOf(this.active()) + 1);

  open(id: CardId): void {
    this.active.set(id);
    this.opened.set(true);
  }

  close(): void {
    this.opened.set(false);
  }

  goTo(id: CardId): void {
    this.slideDirection.set(indexOf(id) >= indexOf(this.active()) ? 'forward' : 'back');
    this.active.set(id);
  }

  next(): void {
    this.step(1);
  }

  previous(): void {
    this.step(-1);
  }

  private step(offset: 1 | -1): void {
    const target = (indexOf(this.active()) + offset + CARD_LINKS.length) % CARD_LINKS.length;
    this.slideDirection.set(offset > 0 ? 'forward' : 'back');
    this.active.set(CARD_LINKS[target].id);
  }
}
