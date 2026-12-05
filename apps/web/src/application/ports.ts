import type { Position, Progress } from '@mathe/domain';

export type ViewMode = 'learn' | 'overview';

/** Was zwischen zwei Besuchen erhalten bleibt. */
export interface LearnerState {
  position: Position;
  mode: ViewMode;
  progress: Progress;
}

/** Port: Wo der Lernstand gespeichert wird, entscheidet die Infrastruktur. */
export interface LearnerStateRepository {
  load(): LearnerState | null;
  save(state: LearnerState): void;
}
