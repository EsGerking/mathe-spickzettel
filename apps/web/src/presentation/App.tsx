import { useEffect, useRef, useState } from 'react';
import { IonApp, IonButton, IonContent, IonHeader, IonSegment, IonSegmentButton, IonLabel } from '@ionic/react';
import type { LearningService } from '../application/learningService';
import type { ViewMode } from '../application/ports';
import { CardView, Steps } from './components/CardView';
import { Legend, OpBadge } from './components/OpBadge';
import { RichText } from './components/RichText';

export function App({ service, version }: { service: LearningService; version: string }) {
  const [, setTick] = useState(0);
  const [pause, setPause] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => service.subscribe((e) => {
    if (e.type === 'changed') setTick((t) => t + 1);
    if (e.type === 'pauseDue') setPause(e.move);
  }), [service]);

  const state = service.getState();
  const topics = service.getTopics();
  const topic = service.currentTopic();
  const card = service.currentCard();
  const scrollToCard = () => barRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const move = (fn: () => void) => { setPause(null); fn(); scrollToCard(); };

  return (
    <IonApp>
      <IonContent>
        <IonHeader className="ion-no-border top">
          <div className="wrap">
            <h1>Mein Mathe-Spickzettel</h1>
            <p>Brüche, Dezimalzahlen und Prozent. Immer nur eine Karte auf einmal.</p>
            <Legend />
            <div className="how">
              <span><b>1.</b> Thema wählen</span><span><b>2.</b> Bild ansehen, Schritte lesen</span>
              <span><b>3.</b> Beispiel aufdecken</span><span><b>4.</b> Selbst probieren und Sterne sammeln</span>
            </div>
          </div>
        </IonHeader>

        <main className="band">
          <div className="wrap">
            <div className="tiles">
              {topics.map((t, i) => (
                <button key={t.id} className="tile" aria-pressed={i === state.position.topic} onClick={() => move(() => service.selectTopic(i))}>
                  <span className="ic"><RichText text={t.icon} /></span>
                  <b>{t.name}</b>
                  <span className="st">★ {service.stars(t)} von {t.cards.length}</span>
                </button>
              ))}
            </div>

            <div className="bar" ref={barRef}>
              <IonSegment value={state.mode} onIonChange={(e) => service.setMode(e.detail.value as ViewMode)}>
                <IonSegmentButton value="learn"><IonLabel>Karte für Karte</IonLabel></IonSegmentButton>
                <IonSegmentButton value="overview"><IonLabel>Alles auf einen Blick</IonLabel></IonSegmentButton>
              </IonSegment>
              {state.mode === 'learn' && (
                <div className="dots" aria-hidden="true">
                  {topic.cards.map((c, i) => <i key={c.id} className={`${service.isDone(c.id) ? 'd' : ''} ${i === state.position.card ? 'c' : ''}`} />)}
                </div>
              )}
            </div>

            {state.mode === 'learn' ? (
              <>
                <CardView
                  card={card}
                  index={state.position.card}
                  total={topic.cards.length}
                  done={service.isDone(card.id)}
                  pause={pause}
                  onAnswer={(i) => {
                    const before = service.isDone(card.id);
                    service.answer(i);
                    return i === 0 && !before;
                  }}
                />
                <div className="nav">
                  <IonButton fill="outline" disabled={state.position.topic === 0 && state.position.card === 0} onClick={() => move(() => service.goBack())}>Zurück</IonButton>
                  <IonButton className="main" expand="block" onClick={() => move(() => service.goNext())}>
                    {state.position.card < topic.cards.length - 1 ? 'Nächste Karte' : service.isLastCard() ? 'Von vorne' : 'Nächstes Thema'}
                  </IonButton>
                </div>
              </>
            ) : (
              <>
                <h2 className="ovh">{topic.name}</h2>
                <div className="all">
                  {topic.cards.map((c) => (
                    <div key={c.id} className="mini">
                      <div className="chd"><h3><RichText text={c.title} /></h3><OpBadge op={c.op} /></div>
                      <Steps steps={c.steps} />
                      <div className="ex">{c.example.map((l, i) => <div key={i} className="ln"><RichText text={l} /></div>)}</div>
                      <div className="merk"><RichText text={c.merk} /></div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </main>

        <section className="band parents">
          <div className="wrap">
            <details>
              <summary>Für Eltern: Wie diese App beim Lernen hilft</summary>
              <ul>
                <li><b>Kleine Häppchen:</b> Jede Karte hat genau eine Idee. Es ist immer nur eine Karte zu sehen.</li>
                <li><b>Erst Bild, dann Zahl:</b> Pizza, Streifen oder Zahlenstrahl kommen vor der Rechnung.</li>
                <li><b>Feste Farben:</b> Plus grün, Minus rot, Mal blau, Geteilt lila.</li>
                <li><b>Höchstens 3 Schritte:</b> Kurz und nummeriert. Laut mitsprechen hilft.</li>
                <li><b>Beispiel Schritt für Schritt:</b> Zeile für Zeile aufdecken hält die Aufmerksamkeit bei einem Schritt.</li>
                <li><b>Sofort Rückmeldung:</b> Richtig gibt einen Stern, falsch darf man sofort nochmal probieren.</li>
                <li><b>Bewegungspausen:</b> Nach 4 neuen Sternen kommt eine kurze Bewegung.</li>
                <li><b>Tipp:</b> 10 bis 15 Minuten am Stück, ein Thema pro Tag. Lobt den Einsatz, nicht nur das Ergebnis.</li>
              </ul>
            </details>
            <p className="ver">Version {version} · Die Sterne werden nur auf diesem Gerät gespeichert.</p>
          </div>
        </section>
      </IonContent>
    </IonApp>
  );
}
