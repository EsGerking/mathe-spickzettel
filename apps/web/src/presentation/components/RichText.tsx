import { tokenize, toPlainText } from '@mathe/domain';

/** Zeigt Text mit echten Bruchstrichen und Periodenstrichen. */
export function RichText({ text }: { text: string }) {
  return (
    <span aria-label={toPlainText(text)}>
      {tokenize(text).map((t, i) => {
        if (t.type === 'fraction') {
          return (
            <span key={i} className="fr" aria-hidden="true">
              <b>{t.numerator}</b>
              <b>{t.denominator}</b>
            </span>
          );
        }
        if (t.type === 'periodic') return <span key={i} className="per" aria-hidden="true">{t.value}</span>;
        return <span key={i} aria-hidden="true">{t.value}</span>;
      })}
    </span>
  );
}
