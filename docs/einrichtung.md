# Einrichtung (einmalig)

Das Firebase-Projekt gibt es schon. Es fehlen nur der Schlüssel für GitHub und die Projekt-ID.

## A. Hosting in Firebase einschalten

1. https://console.firebase.google.com öffnen und das Projekt wählen.
2. Links **Hosting** öffnen (unter „Build“ bzw. „Erstellen“). Steht dort **Los geht's**, draufklicken und die Schritte mit **Weiter** durchklicken. Die Befehle auf diesen Seiten nicht ausführen, das macht die Pipeline.

## B. Schlüssel und Projekt-ID holen

1. Oben links Zahnrad → **Projekteinstellungen**.
2. Reiter **Allgemein**: die **Projekt-ID** notieren.
3. Reiter **Dienstkonten** → **Neuen privaten Schlüssel generieren** → **Schlüssel generieren**. Eine JSON-Datei wird heruntergeladen.

## C. In GitHub eintragen

https://github.com/EsGerking/mathe-spickzettel/settings/secrets/actions öffnen.

1. Reiter **Secrets** → **New repository secret**: Name `GCP_SA_KEY`, Inhalt der JSON-Datei komplett einfügen, **Add secret**. Danach die Datei löschen.
2. Reiter **Variables** → **New repository variable**: Name `FIREBASE_PROJECT_ID`, Wert = Projekt-ID aus B.2.

Danach deployt jeder PR eine Vorschau und jeder Push auf `main` nach `https://<Projekt-ID>.web.app`.

Fehlt dem Schlüssel ein Recht (Fehler „permission denied“ im Deploy): in https://console.cloud.google.com/iam-admin/iam dem Konto `firebase-adminsdk-…` die Rolle **Firebase Hosting-Administrator** geben.

## D. Branch-Schutz für main

1. Repo → **Settings → Branches → Add branch ruleset** (oder „Add rule“).
2. Ziel: Branch `main`.
3. Anhaken: **Require a pull request before merging**, **Require status checks to pass** und dort `Build, Typen, Tests, Architektur` auswählen, **Block force pushes**.
4. Speichern.
