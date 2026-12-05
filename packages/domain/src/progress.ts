import type { Topic } from './model';

/** Nach so vielen neuen Sternen kommt eine Bewegungspause. */
export const PAUSE_EVERY = 4;

export interface Progress {
  /** Karten-IDs, deren Frage schon richtig beantwortet wurde. */
  done: Record<string, true>;
  /** Anzahl neuer Sterne insgesamt, zählt die Pausen. */
  stars: number;
}

export interface Position {
  topic: number;
  card: number;
}

export const emptyProgress = (): Progress => ({ done: {}, stars: 0 });

export interface AnswerResult {
  correct: boolean;
  firstTime: boolean;
  pauseDue: boolean;
  progress: Progress;
}

/** Wertet eine Antwort aus. Index 0 ist immer die richtige Antwort. */
export function answer(progress: Progress, cardId: string, optionIndex: number): AnswerResult {
  if (optionIndex !== 0) return { correct: false, firstTime: false, pauseDue: false, progress };
  if (progress.done[cardId]) return { correct: true, firstTime: false, pauseDue: false, progress };
  const stars = progress.stars + 1;
  return {
    correct: true,
    firstTime: true,
    pauseDue: stars % PAUSE_EVERY === 0,
    progress: { done: { ...progress.done, [cardId]: true }, stars },
  };
}

export const starsInTopic = (topic: Topic, progress: Progress): number =>
  topic.cards.filter((c) => progress.done[c.id]).length;

export function next(topics: Topic[], pos: Position): Position {
  if (pos.card < topics[pos.topic].cards.length - 1) return { topic: pos.topic, card: pos.card + 1 };
  return { topic: (pos.topic + 1) % topics.length, card: 0 };
}

export function previous(topics: Topic[], pos: Position): Position {
  if (pos.card > 0) return { topic: pos.topic, card: pos.card - 1 };
  if (pos.topic > 0) return { topic: pos.topic - 1, card: topics[pos.topic - 1].cards.length - 1 };
  return pos;
}

export function clampPosition(topics: Topic[], pos: Position): Position {
  const topic = Number.isInteger(pos.topic) && topics[pos.topic] ? pos.topic : 0;
  const card = Number.isInteger(pos.card) && topics[topic].cards[pos.card] ? pos.card : 0;
  return { topic, card };
}

/** Feste Mischung je Karte, damit die richtige Antwort nicht immer vorne steht. */
export function shuffledOrder(length: number, seed: number): number[] {
  const order = Array.from({ length }, (_, i) => i);
  let s = (seed * 9301 + 49297) % 2147483647 || 1;
  for (let i = order.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export const seedFor = (cardId: string): number =>
  [...cardId].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 100000, 7);
