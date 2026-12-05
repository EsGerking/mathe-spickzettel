import { describe, expect, it } from 'vitest';
import { LearningService, type LearningEvent } from './learningService';
import type { LearnerState, LearnerStateRepository } from './ports';

class MemoryRepo implements LearnerStateRepository {
  saved: LearnerState | null = null;
  load() { return this.saved; }
  save(s: LearnerState) { this.saved = s; }
}

describe('LearningService', () => {
  it('speichert Stern und Position', () => {
    const repo = new MemoryRepo();
    const s = new LearningService(repo);
    s.answer(0);
    s.goNext();
    expect(repo.saved?.progress.stars).toBe(1);
    expect(repo.saved?.position).toEqual({ topic: 0, card: 1 });
  });

  it('meldet nach 4 Sternen eine Pause', () => {
    const s = new LearningService(new MemoryRepo());
    const events: LearningEvent[] = [];
    s.subscribe((e) => events.push(e));
    for (let i = 0; i < 4; i++) { s.answer(0); s.goNext(); }
    expect(events.some((e) => e.type === 'pauseDue')).toBe(true);
  });

  it('übersteht kaputten gespeicherten Stand', () => {
    const repo = new MemoryRepo();
    repo.saved = { position: { topic: 42, card: -1 }, mode: 'learn', progress: { done: {}, stars: 0 } };
    expect(new LearningService(repo).getState().position).toEqual({ topic: 0, card: 0 });
  });
});
