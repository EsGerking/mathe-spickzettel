import { describe, expect, it } from 'vitest';
import { TOPICS, answer, emptyProgress, next, previous, shuffledOrder, tokenize, PAUSE_EVERY, starsInTopic, clampPosition } from './index';

describe('Schreibweise', () => {
  it('erkennt Brüche, Perioden und Text', () => {
    expect(tokenize('[3/4] = 0,{6}')).toEqual([
      { type: 'fraction', numerator: '3', denominator: '4' },
      { type: 'text', value: ' = 0,' },
      { type: 'periodic', value: '6' },
    ]);
  });
  it('lässt normalen Text unverändert', () => {
    expect(tokenize('5 · 3')).toEqual([{ type: 'text', value: '5 · 3' }]);
  });
});

describe('Fortschritt', () => {
  it('gibt bei richtiger Antwort einen Stern, aber nur einmal', () => {
    const r1 = answer(emptyProgress(), 'b1', 0);
    expect(r1).toMatchObject({ correct: true, firstTime: true });
    const r2 = answer(r1.progress, 'b1', 0);
    expect(r2.firstTime).toBe(false);
    expect(r2.progress.stars).toBe(1);
  });
  it('zählt falsche Antworten nicht', () => {
    expect(answer(emptyProgress(), 'b1', 2)).toMatchObject({ correct: false, progress: { stars: 0 } });
  });
  it('schlägt nach jedem vierten Stern eine Pause vor', () => {
    let p = emptyProgress();
    const pauses: boolean[] = [];
    for (let i = 0; i < PAUSE_EVERY * 2; i++) {
      const r = answer(p, `k${i}`, 0);
      pauses.push(r.pauseDue);
      p = r.progress;
    }
    expect(pauses.filter(Boolean)).toHaveLength(2);
    expect(starsInTopic(TOPICS[0], p)).toBe(0);
  });
  it('blättert über Themengrenzen', () => {
    const last = { topic: 0, card: TOPICS[0].cards.length - 1 };
    expect(next(TOPICS, last)).toEqual({ topic: 1, card: 0 });
    expect(previous(TOPICS, { topic: 1, card: 0 })).toEqual(last);
    expect(previous(TOPICS, { topic: 0, card: 0 })).toEqual({ topic: 0, card: 0 });
    expect(clampPosition(TOPICS, { topic: 99, card: 99 })).toEqual({ topic: 0, card: 0 });
  });
  it('mischt fest und vollständig', () => {
    const o = shuffledOrder(3, 42);
    expect([...o].sort()).toEqual([0, 1, 2]);
    expect(shuffledOrder(3, 42)).toEqual(o);
  });
});

describe('Inhalte', () => {
  const cards = TOPICS.flatMap((t) => t.cards);
  it('haben eindeutige IDs', () => {
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
  });
  it('haben höchstens 3 Schritte und genau 3 verschiedene Antworten', () => {
    for (const c of cards) {
      expect(c.steps.length, c.id).toBeLessThanOrEqual(3);
      expect(new Set(c.quiz.options).size, c.id).toBe(3);
    }
  });
  it('nutzen nur Brüche bis 9/9 in den Quizfragen', () => {
    for (const c of cards) {
      for (const t of tokenize(c.quiz.question)) {
        if (t.type === 'fraction' && /^\d+$/.test(t.numerator) && /^\d+$/.test(t.denominator)) {
          expect(Number(t.denominator), c.id).toBeLessThanOrEqual(9);
        }
      }
    }
  });
  it('haben keine kaputte Schreibweise', () => {
    const all = cards.flatMap((c) => [c.title, c.merk, ...c.steps, ...c.example, c.quiz.question, ...c.quiz.options]);
    for (const s of all) {
      const rest = tokenize(s).filter((t) => t.type === 'text').map((t) => (t as { value: string }).value).join('');
      expect(rest, s).not.toMatch(/[[\]{}]/);
    }
  });
});
