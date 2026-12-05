import {
  MOVES, TOPICS, answer, clampPosition, emptyProgress, next, previous, starsInTopic,
  type Card, type Topic,
} from '@mathe/domain';
import type { LearnerState, LearnerStateRepository, ViewMode } from './ports';

export type LearningEvent =
  | { type: 'changed'; state: LearnerState }
  | { type: 'answered'; cardId: string; correct: boolean; firstTime: boolean }
  | { type: 'pauseDue'; move: string };

type Listener = (event: LearningEvent) => void;

/**
 * Fassade für die Oberfläche: alle Anwendungsfälle an einer Stelle.
 * Änderungen werden als Ereignisse gemeldet.
 */
export class LearningService {
  private state: LearnerState;
  private listeners = new Set<Listener>();

  constructor(private readonly repo: LearnerStateRepository, private readonly topics: Topic[] = TOPICS) {
    const saved = repo.load();
    this.state = {
      position: clampPosition(topics, saved?.position ?? { topic: 0, card: 0 }),
      mode: saved?.mode === 'overview' ? 'overview' : 'learn',
      progress: saved?.progress ?? emptyProgress(),
    };
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  getState(): LearnerState { return this.state; }
  getTopics(): Topic[] { return this.topics; }
  currentTopic(): Topic { return this.topics[this.state.position.topic]; }
  currentCard(): Card { return this.currentTopic().cards[this.state.position.card]; }
  stars(topic: Topic): number { return starsInTopic(topic, this.state.progress); }
  isDone(cardId: string): boolean { return Boolean(this.state.progress.done[cardId]); }
  isLastCard(): boolean {
    const { topic, card } = this.state.position;
    return topic === this.topics.length - 1 && card === this.topics[topic].cards.length - 1;
  }

  selectTopic(topic: number): void { this.update({ position: clampPosition(this.topics, { topic, card: 0 }) }); }
  goNext(): void { this.update({ position: next(this.topics, this.state.position) }); }
  goBack(): void { this.update({ position: previous(this.topics, this.state.position) }); }
  setMode(mode: ViewMode): void { this.update({ mode }); }

  answer(optionIndex: number): void {
    const card = this.currentCard();
    const r = answer(this.state.progress, card.id, optionIndex);
    this.emit({ type: 'answered', cardId: card.id, correct: r.correct, firstTime: r.firstTime });
    if (r.progress !== this.state.progress) this.update({ progress: r.progress });
    if (r.pauseDue) this.emit({ type: 'pauseDue', move: MOVES[(r.progress.stars / 4) % MOVES.length] });
  }

  private update(patch: Partial<LearnerState>): void {
    this.state = { ...this.state, ...patch };
    this.repo.save(this.state);
    this.emit({ type: 'changed', state: this.state });
  }

  private emit(e: LearningEvent): void { this.listeners.forEach((l) => l(e)); }
}
