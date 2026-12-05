/** Rechenarten. Jede hat eine feste Farbe in der Oberfläche. */
export type Op = 'add' | 'sub' | 'mul' | 'div';

export const OPERATIONS: Record<Op, { symbol: string; word: string; term: string }> = {
  add: { symbol: '+', word: 'Plus', term: 'Addition' },
  sub: { symbol: '−', word: 'Minus', term: 'Subtraktion' },
  mul: { symbol: '·', word: 'Mal', term: 'Multiplikation' },
  div: { symbol: ':', word: 'Geteilt', term: 'Division' },
};

/**
 * Bilder beschreiben, was gezeigt wird – nicht wie.
 * Die Oberfläche entscheidet über das Zeichnen.
 * Texte dürfen Bruch-Schreibweise enthalten: [3/4] und Perioden {3}.
 */
export type Picture =
  | { kind: 'pizza'; parts: number; filled: number; size?: 'small' | 'normal' }
  | { kind: 'segments'; parts: number; filled: number; label?: string }
  | { kind: 'numberLine'; parts: number; mark: number; jumpFrom?: number }
  | { kind: 'grid100'; filled: number }
  | { kind: 'placeValue'; digits: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'triangle' }
  | { kind: 'text'; text: string; op?: Op };

export interface Quiz {
  question: string;
  /** Die erste Antwort ist immer die richtige. Die Oberfläche mischt. */
  options: [string, string, string];
}

export interface Card {
  id: string;
  title: string;
  op?: Op;
  pictures: Picture[];
  steps: string[];
  example: string[];
  merk: string;
  quiz: Quiz;
}

export interface Topic {
  id: string;
  icon: string;
  name: string;
  cards: Card[];
}
