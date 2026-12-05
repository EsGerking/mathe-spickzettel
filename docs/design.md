# Design

## Eigener Stil statt Notion-Stil

Die App ist für ein Kind von 10 bis 11 Jahren mit ADHS. Deshalb gilt ein eigener Stil, der in der ganzen App gleich bleibt: kräftige, feste Farben je Rechenart, große Schrift, runde Formen. Ionic liefert Struktur und Bedienelemente. Diese Abweichung vom Notion-Stil ist mit Esbjörn abzustimmen.

## Lernmethoden

| Methode | Umsetzung |
|---|---|
| Chunking | Eine Karte, eine Idee. Es ist immer nur eine Karte zu sehen. |
| Konkret → Bild → Zahl | Jede Karte beginnt mit Pizza, Streifen, Zahlenstrahl oder Hunderterfeld. |
| Farbcodierung | Plus grün, Minus rot, Mal blau, Geteilt lila; immer mit Fachwort in Klammern. |
| Kurze Schrittfolgen | Höchstens 3 nummerierte Schritte (durch Tests abgesichert). |
| Schrittweises Aufdecken | Das Beispiel erscheint Zeile für Zeile. |
| Merksätze | Eine Eselsbrücke pro Karte, gelb hinterlegt. |
| Sofortige Rückmeldung | Mini-Frage mit 3 Antworten; falsch darf sofort wiederholt werden. |
| Belohnung | Sterne pro Karte, Fortschritt pro Thema und als Punkte. |
| Bewegungspausen | Nach 4 neuen Sternen ein Bewegungsvorschlag. |
| Spickzettel-Ansicht | „Alles auf einen Blick“ zum Nachschlagen bei den Hausaufgaben. |

## Farben

| Zweck | Hell | Dunkel |
|---|---|---|
| Kopf, Akzent | #22306b | #1a2350 |
| Plus (Addition) | #178a4a | #4fd18b |
| Minus (Subtraktion) | #d63a22 | #ff7a62 |
| Mal (Multiplikation) | #1769d6 | #5aa2ff |
| Geteilt (Division) | #8a3fd1 | #c08bff |
| Merksatz | #fff1b8 | #4a3f12 |

Alle Farben stehen nur in `apps/web/src/presentation/theme.css`. Der Dunkelmodus folgt der Systemeinstellung.

## Schrift

Baloo 2 für Überschriften und Zahlen, Nunito für Text. Fließtext 18 px, nichts unter 13 px.

## Logo, Icon, Vorschaubild

`apps/web/public/icon-v1.svg` (Pizza mit drei von vier Stücken, also 3/4). PNGs und `og-image-v1.png` erzeugt `scripts/generate-icons.mjs`. Bei einem neuen Logo die Versionsnummer im Dateinamen erhöhen, sonst zeigt iOS das alte Icon.
