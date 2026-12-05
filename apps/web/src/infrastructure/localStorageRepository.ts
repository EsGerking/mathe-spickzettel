import type { LearnerState, LearnerStateRepository } from '../application/ports';

const KEY = 'mathe-spickzettel:v1';

/** Adapter: speichert den Lernstand nur auf diesem Gerät. */
export class LocalStorageRepository implements LearnerStateRepository {
  load(): LearnerState | null {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const s = JSON.parse(raw) as Partial<LearnerState>;
      if (!s || typeof s !== 'object' || !s.position || !s.progress) return null;
      return {
        position: { topic: Number(s.position.topic), card: Number(s.position.card) },
        mode: s.mode === 'overview' ? 'overview' : 'learn',
        progress: { done: { ...(s.progress.done ?? {}) }, stars: Number(s.progress.stars) || 0 },
      };
    } catch {
      return null;
    }
  }

  save(state: LearnerState): void {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* privater Modus: ohne Speichern weiter */ }
  }
}
