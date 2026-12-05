# Architektur

## Überblick

```
packages/domain          Domain: Lerninhalte, Bruch-Schreibweise, Fortschrittsregeln (ohne Abhängigkeiten)
apps/web/src/application Application: LearningService (Fassade), Port LearnerStateRepository, Ereignisse
apps/web/src/infrastructure Infrastructure: LocalStorageRepository (Adapter für den Port)
apps/web/src/presentation Presentation: Ionic-React-Oberfläche
apps/web/src/main.tsx    Kompositionswurzel: steckt die Schichten zusammen
infra/                   OpenTofu: Firebase-Projekt, Web-App, Hosting-Site
```

Abhängigkeiten zeigen nur nach innen: Presentation → Application → Domain, Infrastructure → Application → Domain. Die Oberfläche kennt die Infrastruktur nicht. `scripts/check-architecture.mjs` prüft das in jedem PR.

Ein Backend gibt es noch nicht. Alles läuft im Browser, der Lernstand bleibt auf dem Gerät. Kommen später mehrere Nutzer dazu, entsteht `services/api` (Node, TypeScript) als weiterer Adapter für denselben Port.

## Architekturprinzipien

| Prinzip | Umsetzung |
|---|---|
| Design vom Nutzer aus | Lernmethoden für Kinder mit ADHS bestimmen Aufbau und Oberfläche (siehe design.md). |
| Agile Architektur | Kleine Schichten, neue Speicher oder Dienste als weitere Adapter. |
| Cloud First | Firebase Hosting, keine eigenen Server. |
| Open Standards, Open Source | PWA, HTML5, JSON, React, Ionic, Vite, OpenTofu. |
| Lose Kopplung | Oberfläche spricht nur mit der Fassade, Speicher nur über den Port. |
| Encapsulate and Isolate | Jedes Paket hat eine Schnittstelle (`index.ts`); Grenzen werden geprüft. |
| Design von der Schnittstelle her | Port `LearnerStateRepository` und `LearningService` zuerst festgelegt. |
| Design for Automation | Prüfung, Infrastruktur, Deploy und Vorschau laufen nur über Workflows. |
| Defense in Depth | Sicherheits-Header im Hosting, kein Login und keine personenbezogenen Daten, Eingaben aus dem Speicher werden geprüft, Secrets nur in GitHub. |

## Architekturpattern

| Pattern | Umsetzung |
|---|---|
| Onion-Architektur | siehe Überblick |
| Moderne Web-Architektur | HTML5, PWA mit Service Worker, Inhalte als JSON-artige Daten |
| Facade | `LearningService` bündelt alle Anwendungsfälle |
| Event-Driven | Der Service meldet `changed`, `answered`, `pauseDue`; die Oberfläche hört zu |
| Federated AuthN | Bewusst noch nicht genutzt: kein Login, keine Nutzerdaten (mit Esbjörn abgestimmt). Bei mehreren Nutzern: Firebase Auth mit Google. |
| Gatekeeper | Noch kein schützenswerter Dienst. Kommt mit dem ersten Backend. |

## Ripple-Effekt

- Alle Lerninhalte stehen nur in `packages/domain/src/content.ts`. Karten, Übersicht und Fortschritt leiten sich daraus ab.
- Tests prüfen die Inhalte: eindeutige IDs, höchstens 3 Schritte, genau 3 verschiedene Antworten, Brüche bis 9/9 in Quizfragen, keine kaputte Schreibweise.
- Die Hosting-Site steht in `firebase.json` und `infra/variables.tf`; der Architektur-Check gleicht beide ab.
- Die Versionsnummer kommt aus `package.json` und fließt in Cache-Namen und Anzeige.
