# CLAUDE.md

Mathe-Spickzettel: Lernkarten-PWA zu Brüchen, Dezimalzahlen und Prozent für ein Kind von 10 bis 11 Jahren mit ADHS. Mit Esbjörn immer auf Deutsch kommunizieren.

## Verbindlich

Code-Struktur, Architekturprinzipien und Architekturpattern müssen bei jedem PR und jeder Änderung beachtet werden. Abweichungen nur nach Rücksprache mit Esbjörn. Jeder PR nennt kurz, wie die Prinzipien eingehalten sind. Details: docs/architektur.md.

## Code-Struktur (Onion)

- `packages/domain`: Inhalte, Regeln, Schreibweise. Keine Abhängigkeiten, ohne Mocks testbar.
- `apps/web/src/application`: Fassade `LearningService`, Ports, Ereignisse. Importiert nur die Domain.
- `apps/web/src/infrastructure`: Adapter für Ports (z. B. localStorage).
- `apps/web/src/presentation`: Ionic React. Kennt keine Infrastruktur.
- `apps/web/src/main.tsx`: einzige Stelle, die alles zusammensteckt.
- `npm run check:arch` prüft die Grenzen.

## Prinzipien

Design vom Nutzer aus · Agile Architektur · Cloud First · Open Standards und Open Source · Lose Kopplung · Encapsulate and Isolate · Design von der Schnittstelle her · Design for Automation · Defense in Depth.

## Pattern

Onion-Architektur · Moderne Web-Architektur (HTML5, REST, JSON) · Facade · Federated AuthN (Firebase Auth, sobald es Nutzer gibt) · Gatekeeper vor schützenswerten Diensten · Event-Driven.

## Dauerregeln

- Deploy nur über die Pipeline. Keine lokalen Befehle wie firebase, gcloud oder tofu. Kein OpenTofu für die Mini-App (abgestimmt); kommt ein Backend dazu, dann Infrastruktur als Code.
- Jede Änderung als PR. Vor dem Merge Vorschau-URL nennen und fragen; nach Esbjörns Ja selbst mergen.
- Bei jedem Merge docs/ aktualisieren.
- Nicht umsetzbar, ungedeckte Annahme oder drohender Abbruch: anhalten, informieren, fragen.

## Inhalte

- Nur in `packages/domain/src/content.ts` pflegen. `[3/4]` = Bruch, `{3}` = Periode, erste Quiz-Antwort ist richtig.
- Höchstens 3 Schritte, Fachwort in Klammern: Plus (Addition), Minus (Subtraktion), Mal (Multiplikation), Geteilt (Division).
- Brüche in Quizfragen bis 9/9.

## Befehle

`npm install` · `npm run dev` · `npm run check` (Typen, Tests, Architektur) · `npm run build`
