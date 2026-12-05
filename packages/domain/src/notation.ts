/** Ein Stück Text, aufgeteilt in normalen Text, Brüche und Perioden. */
export type Token =
  | { type: 'text'; value: string }
  | { type: 'fraction'; numerator: string; denominator: string }
  | { type: 'periodic'; value: string };

const PATTERN = /\[([^[\]/]+)\/([^[\]/]+)\]|\{([^{}]+)\}/g;

/** Zerlegt z. B. "[3/4] = 0,{6}" in Tokens. */
export function tokenize(input: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of input.matchAll(PATTERN)) {
    const at = m.index ?? 0;
    if (at > last) out.push({ type: 'text', value: input.slice(last, at) });
    if (m[3] !== undefined) out.push({ type: 'periodic', value: m[3] });
    else out.push({ type: 'fraction', numerator: m[1], denominator: m[2] });
    last = at + m[0].length;
  }
  if (last < input.length) out.push({ type: 'text', value: input.slice(last) });
  return out;
}

/** Klartext für Bildschirmleser und Suche: [3/4] → "3/4". */
export function toPlainText(input: string): string {
  return tokenize(input)
    .map((t) => (t.type === 'fraction' ? `${t.numerator}/${t.denominator}` : t.value))
    .join('');
}
