import type { Picture } from '@mathe/domain';
import { RichText } from './RichText';

function Pizza({ parts, filled, size }: { parts: number; filled: number; size?: 'small' | 'normal' }) {
  const px = size === 'small' ? 110 : 150;
  const at = (t: number) => [100 + 92 * Math.cos(t), 100 + 92 * Math.sin(t)];
  return (
    <svg viewBox="0 0 200 200" width={px} height={px} aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="var(--crust)" />
      {Array.from({ length: parts }, (_, i) => {
        const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / parts;
        const a1 = a0 + (2 * Math.PI) / parts;
        const [x0, y0] = at(a0);
        const [x1, y1] = at(a1);
        const d = parts === 1
          ? 'M100,8A92,92 0 1 1 99.9,8Z'
          : `M100,100L${x0.toFixed(1)},${y0.toFixed(1)}A92,92 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}Z`;
        return <path key={i} d={d} fill={i < filled ? 'var(--fill)' : 'var(--empty)'} stroke="var(--crust)" strokeWidth="5" />;
      })}
    </svg>
  );
}

function Segments({ parts, filled, label }: { parts: number; filled: number; label?: string }) {
  return (
    <div className="segwrap">
      <div className="segs">{Array.from({ length: parts }, (_, i) => <i key={i} className={i < filled ? 'f' : ''} />)}</div>
      {label && <span className="seglabel"><RichText text={label} /></span>}
    </div>
  );
}

function NumberLine({ parts, mark, jumpFrom }: { parts: number; mark: number; jumpFrom?: number }) {
  const X = (i: number) => 30 + (i * 340) / parts;
  const right = jumpFrom !== undefined && mark > jumpFrom;
  const col = right ? 'var(--op-add)' : 'var(--op-sub)';
  return (
    <svg viewBox="0 0 400 110" width="400" className="nl" aria-hidden="true">
      <line x1="20" y1="70" x2="380" y2="70" stroke="currentColor" strokeWidth="3" />
      {Array.from({ length: parts + 1 }, (_, i) => {
        const big = i === 0 || i === parts;
        return (
          <g key={i}>
            <line x1={X(i)} y1={big ? 56 : 62} x2={X(i)} y2={big ? 84 : 78} stroke="currentColor" strokeWidth={big ? 4 : 2} />
            <text x={X(i)} y="104" textAnchor="middle" fontSize={big ? 20 : 15} fill="currentColor">{i === 0 ? '0' : i === parts ? '1' : `${i}/${parts}`}</text>
          </g>
        );
      })}
      {jumpFrom !== undefined && (
        <>
          <path d={`M${X(jumpFrom)},62 Q${(X(jumpFrom) + X(mark)) / 2},8 ${X(mark)},62`} fill="none" stroke={col} strokeWidth="4" />
          <text x={(X(jumpFrom) + X(mark)) / 2} y="26" textAnchor="middle" fontSize="18" fill={col}>{right ? '+ nach rechts' : '− nach links'}</text>
        </>
      )}
      <circle cx={X(mark)} cy="70" r="9" fill="var(--op-sub)" />
    </svg>
  );
}

function Triangle() {
  const box = (x: number, y: number, w: number, color: string, title: string, value: string) => (
    <g>
      <rect x={x} y={y} width={w} height="72" rx="16" fill={color} />
      <text x={x + w / 2} y={y + 26} textAnchor="middle" fill="#fff" fontSize="18">{title}</text>
      <text x={x + w / 2} y={y + 60} textAnchor="middle" fill="#fff" fontSize="28">{value}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 460 240" width="460" aria-label="Dreieck: 3/4 gleich 0,75 gleich 75 Prozent">
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0L10,5L0,10Z" fill="currentColor" />
        </marker>
      </defs>
      {[[185, 78, 115, 160], [275, 78, 345, 160], [165, 200, 295, 200]].map(([a, b, c, d], i) => (
        <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="currentColor" strokeWidth="4" markerStart="url(#ah)" markerEnd="url(#ah)" />
      ))}
      {box(165, 4, 130, '#e8670c', 'Bruch', '3/4')}
      {box(15, 164, 150, '#1769d6', 'Dezimalzahl', '0,75')}
      {box(295, 164, 150, '#178a4a', 'Prozent', '75 %')}
      <text x="118" y="112" textAnchor="middle" fontSize="22" fill="currentColor">1</text>
      <text x="342" y="112" textAnchor="middle" fontSize="22" fill="currentColor">2</text>
      <text x="230" y="192" textAnchor="middle" fontSize="22" fill="currentColor">3</text>
    </svg>
  );
}

export function PictureView({ picture }: { picture: Picture }) {
  switch (picture.kind) {
    case 'pizza': return <Pizza {...picture} />;
    case 'segments': return <Segments {...picture} />;
    case 'numberLine': return <NumberLine {...picture} />;
    case 'grid100':
      return <div className="g100" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} className={i < picture.filled ? 'f' : ''} />)}</div>;
    case 'placeValue': {
      const names = ['E', 'Komma', 'z', 'h', 't'];
      return (
        <div className="pv">
          {picture.digits.map((d, i) => <div key={i} className={d === ',' ? 'k' : ''}>{d}<small>{names[i]}</small></div>)}
        </div>
      );
    }
    case 'table':
      return (
        <div className="scroll">
          <table>
            <thead><tr>{picture.head.map((h, i) => <th key={i}><RichText text={h} /></th>)}</tr></thead>
            <tbody>{picture.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><RichText text={c} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    case 'triangle': return <Triangle />;
    case 'text': return <b className={`bigtext ${picture.op ? `c-${picture.op}` : ''}`}><RichText text={picture.text} /></b>;
  }
}
