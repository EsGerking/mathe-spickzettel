# Richtlinien

- Kommunikation mit Esbjörn auf Deutsch.
- Code-Struktur, Architekturprinzipien und Architekturpattern sind verbindlich. Abweichungen nur nach Rücksprache.
- Jede Änderung als PR. Jeder PR nennt kurz, wie die Prinzipien eingehalten sind.
- Vor dem Merge: Vorschau-URL nennen und nachfragen. Nach dem Ja selbst mergen.
- Merge nur mit grünen Checks.
- Bei jedem Merge `docs/` aktualisieren.
- Deploy nur über die Pipeline. Kommt später Infrastruktur dazu (Backend), dann als Code. Keine lokalen Befehle wie `firebase`, `gcloud` oder `tofu`.
- Keine Secrets im Repo. Zugangsdaten nur als GitHub-Secrets.
- Keine personenbezogenen Daten erheben. Kommen Nutzerkonten dazu: DSGVO-konform, Rechte sauber trennen.
- Texte für Kinder: kurze Sätze, höchstens 3 Schritte, Fachwort in Klammern, Brüche in Quizfragen bis 9/9.
- Ist etwas nicht umsetzbar oder droht ein Abbruch: anhalten, kurz informieren, fragen.
