# Mathe-Spickzettel

**Brüche, Dezimalzahlen und Prozent in kleinen Lernkarten, für Kinder ab 10 Jahren, auch mit ADHS.** Ein Thema wählen, eine Karte nach der anderen: erst ein Bild, dann höchstens drei Schritte, ein Beispiel zum Aufdecken, ein Merksatz und eine Mini-Frage mit Stern. Nach vier Sternen kommt eine Bewegungspause. Die App läuft im Browser, lässt sich auf dem Handy installieren und funktioniert offline.

Adresse: https://<Projekt-ID>.web.app (Standard-Site des Firebase-Projekts)

## Was drin ist

| Thema | Inhalt |
|---|---|
| Brüche verstehen | Zähler/Nenner, erweitern, kürzen, gemischte Zahlen, vergleichen |
| Rechnen mit Brüchen | Plus (Addition), Minus (Subtraktion), Mal (Multiplikation), Geteilt (Division) |
| Zahlenstrahl | Brüche eintragen, springen, vergleichen |
| Brüche und Größen | kg, h, m, l, €; Größen als Bruch |
| Dezimalzahlen | Stellenwerttafel, Bruch ↔ Dezimalzahl, vergleichen |
| Rechnen mit Dezimalzahlen | alle vier Rechenarten, · und : durch 10, 100, 1000 |
| Gemischt und periodisch | Bruch und Dezimalzahl zusammen, abbrechend, periodisch, Neuner-Trick |
| Prozent | Grundwert, Prozentwert, Prozentsatz, Rabatt |
| Umwandeln | Umwandel-Dreieck, Paare zum Auswendiglernen |

## Entwickeln

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run check
```

`npm run check` prüft Typen, Tests und die Schichtgrenzen. Gebaut und deployt wird nur über die GitHub-Workflows.

## Dokumentation

- [Architektur](docs/architektur.md): Onion-Architektur, Prinzipien, Pattern
- [Design](docs/design.md): Lernmethoden, Farben, Komponenten
- [Gesamtdokumentation](docs/dokumentation.md): Aufbau, Inhalte pflegen, Deploy
- [Richtlinien](docs/richtlinien.md): Arbeitsweise, PRs, Sicherheit
- [Einrichtung](docs/einrichtung.md): Firebase-Schlüssel, Secret, Branch-Schutz
