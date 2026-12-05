import { useEffect, useState } from 'react';
import { IonButton } from '@ionic/react';
import { seedFor, shuffledOrder, type Card } from '@mathe/domain';
import { PictureView } from './Pictures';
import { RichText } from './RichText';
import { OpBadge } from './OpBadge';

interface Props {
  card: Card;
  index: number;
  total: number;
  done: boolean;
  pause: string | null;
  onAnswer: (optionIndex: number) => boolean;
}

export function Steps({ steps }: { steps: string[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => <li key={i}><b>{i + 1}</b><span><RichText text={s} /></span></li>)}
    </ol>
  );
}

/** Eine Lernkarte: Bild → Schritte → Beispiel zum Aufdecken → Merksatz → selbst probieren. */
export function CardView({ card, index, total, done, pause, onAnswer }: Props) {
  const [shown, setShown] = useState(1);
  const [tried, setTried] = useState<Record<number, 'r' | 'w'>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => { setShown(1); setTried({}); setFeedback(null); }, [card.id]);

  const order = shuffledOrder(3, seedFor(card.id));
  const allShown = shown >= card.example.length;

  const pick = (i: number) => {
    const firstStar = onAnswer(i);
    if (i === 0) {
      setTried((t) => ({ ...t, [i]: 'r' }));
      setFeedback({ ok: true, text: firstStar ? 'Richtig! Du bekommst einen Stern ★' : 'Richtig!' });
    } else {
      setTried((t) => ({ ...t, [i]: 'w' }));
      setFeedback({ ok: false, text: 'Noch nicht. Schau nochmal auf die Schritte oben und probier es gleich nochmal.' });
    }
  };

  return (
    <article className="lcard">
      <div className="chd">
        <h2><RichText text={card.title} /></h2>
        <OpBadge op={card.op} />
        <span className="cnum">Karte {index + 1} von {total}</span>
      </div>

      {card.pictures.length > 0 && (
        <div className="pic">{card.pictures.map((p, i) => <PictureView key={i} picture={p} />)}</div>
      )}

      <section><div className="lbl">So geht's</div><Steps steps={card.steps} /></section>

      <section>
        <div className="lbl">Beispiel</div>
        <div className="ex">
          {card.example.slice(0, shown).map((l, i) => (
            <div key={i} className={`ln ${i === shown - 1 && i > 0 ? 'new' : ''}`}><RichText text={l} /></div>
          ))}
        </div>
        {!allShown && (
          <div className="reveal">
            <IonButton fill="outline" onClick={() => setShown((s) => s + 1)}>Nächster Schritt</IonButton>
            <IonButton fill="clear" onClick={() => setShown(card.example.length)}>Alles zeigen</IonButton>
          </div>
        )}
      </section>

      <div className="merk"><small>Merksatz</small><RichText text={card.merk} /></div>

      <section className="quiz">
        <h3>Du bist dran: <RichText text={card.quiz.question} /></h3>
        <div className="opts">
          {order.map((i) => (
            <button key={i} className={`opt ${tried[i] ?? ''}`} disabled={tried[i] === 'w'} onClick={() => pick(i)}>
              <RichText text={card.quiz.options[i]} />
            </button>
          ))}
        </div>
        <p className={`fb ${feedback ? (feedback.ok ? 'ok' : 'no') : ''}`} role="status">
          {feedback?.text ?? (done ? '★ Diese Karte hast du schon geschafft.' : '')}
        </p>
        {pause && (
          <div className="pause"><b>Bewegungspause!</b>Super, schon wieder 4 Sterne. {pause} Danach geht's weiter.</div>
        )}
      </section>
    </article>
  );
}
