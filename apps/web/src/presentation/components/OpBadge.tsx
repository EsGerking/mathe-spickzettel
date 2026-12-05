import { OPERATIONS, type Op } from '@mathe/domain';

export function OpBadge({ op }: { op?: Op }) {
  if (!op) return null;
  const o = OPERATIONS[op];
  return (
    <span className={`badge bg-${op}`}>
      <i>{o.symbol}</i>{o.word} ({o.term})
    </span>
  );
}

export function Legend() {
  return (
    <div className="legend">
      {(Object.keys(OPERATIONS) as Op[]).map((op) => (
        <div key={op} className="op">
          <i className={`bg-${op}`}>{OPERATIONS[op].symbol}</i>
          <span>{OPERATIONS[op].word}<small>({OPERATIONS[op].term})</small></span>
        </div>
      ))}
    </div>
  );
}
