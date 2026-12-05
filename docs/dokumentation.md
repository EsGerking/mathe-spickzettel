# Gesamtdokumentation

## Inhalte pflegen

Alle Karten stehen in `packages/domain/src/content.ts`. Eine Karte hat:

- `id` (eindeutig), `title`, optional `op` (`add`, `sub`, `mul`, `div`)
- `pictures`: Bilder als Beschreibung, z. B. `{ kind: 'pizza', parts: 4, filled: 3 }`
- `steps`: höchstens 3 kurze Schritte
- `example`: Zeilen, die nacheinander aufgedeckt werden
- `merk`: ein Merksatz
- `quiz`: Frage und 3 Antworten, **die erste ist die richtige** (die App mischt)

Schreibweise in allen Texten: `[3/4]` wird ein Bruch, `{3}` bekommt einen Periodenstrich. Gemischte Zahl: `2[1/3]`.

Nach einer Änderung `npm run check`. Die Tests melden doppelte IDs, zu viele Schritte, doppelte Antworten und kaputte Schreibweise.

## Speichern

Sterne, aktuelle Karte und Ansicht stehen im `localStorage` unter `mathe-spickzettel:v1`, nur auf dem Gerät.

## PWA

`vite-plugin-pwa` erzeugt Manifest und Service Worker. Der Cache-Name enthält die Versionsnummer aus `package.json`; eine neue Version ersetzt den alten Cache. Vor einem Release die Version in `package.json` erhöhen.

## Pipeline

| Workflow | Wann | Was |
|---|---|---|
| `ci.yml` | jeder PR, main | Typen, Tests, Architektur-Check, Build |
| `deploy.yml` | PR | Vorschaukanal `pr-<Nummer>`, läuft nach 7 Tagen ab, Link als PR-Kommentar |
| `deploy.yml` | main | Live auf der Standard-Site `https://<Projekt-ID>.web.app` |
| `preview-cleanup.yml` | PR geschlossen | löscht den Vorschaukanal |

Benötigt: Secret `GCP_SA_KEY` und Variable `FIREBASE_PROJECT_ID` (siehe einrichtung.md).

Das Firebase-Projekt wurde einmal in der Konsole angelegt. Bewusst ohne OpenTofu: Für eine statische Mini-App ohne Nutzerdaten reicht der Hosting-Deploy (mit Esbjörn abgestimmt, 2026-12-05). Braucht die App später ein Backend, kommt Infrastruktur als Code dazu.
