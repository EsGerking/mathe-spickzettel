# Einrichtung (einmalig, in der Konsole)

Diese Schritte haben keine API für den Agenten und werden einmal von Hand erledigt. Danach läuft alles über die Pipeline.

## A. Google-Cloud- und Firebase-Projekt

Das Firebase-Projekt ist schon angelegt. Nichts neu anlegen, nur die Angaben holen:

1. https://console.firebase.google.com öffnen, das Projekt wählen, **Projekteinstellungen**.
2. Die **Projekt-ID** notieren (z. B. `mathe-spickzettel-a1b2c`).
3. Steht unter **Meine Apps** schon eine Web-App, ihre **App-ID** notieren (Form `1:123…:web:abc…`).

Die Pipeline übernimmt das vorhandene Projekt (`infra/imports.tf`). Ist die Projekt-ID genau `mathe-spickzettel`, wird auch die Standard-Site übernommen.

## B. Bucket für den Infrastruktur-Stand

1. https://console.cloud.google.com/storage im neuen Projekt öffnen.
2. **Bucket erstellen**, Name z. B. `<Projekt-ID>-tfstate`, Region `europe-west3`, Zugriff „Einheitlich“, öffentlicher Zugriff verhindert.
3. Namen notieren.

## C. Dienstkonto für die Pipeline

1. https://console.cloud.google.com/iam-admin/serviceaccounts im Projekt öffnen, **Dienstkonto erstellen**, Name `github-deploy`.
2. Rollen geben: **Firebase Admin**, **Service Usage Admin**, **Storage Admin**.
3. Dienstkonto öffnen, **Schlüssel** → **Schlüssel hinzufügen** → **JSON**. Die Datei wird heruntergeladen.

## D. GitHub-Secrets und Variablen

Im Repo **Settings → Secrets and variables → Actions**:

1. Reiter **Secrets**, **New repository secret**: Name `GCP_SA_KEY`, Inhalt der JSON-Datei. Danach die Datei löschen.
2. Reiter **Variables**, **New repository variable**: `FIREBASE_PROJECT_ID` = Projekt-ID aus A.2.
3. Weitere Variable: `TF_STATE_BUCKET` = Bucket-Name aus B.3.
4. Nur wenn es in A.3 schon eine Web-App gab: Variable `FIREBASE_WEB_APP_ID` = App-ID aus A.3. Sonst legt die Pipeline eine neue Web-App an.

## E. Erster Lauf

1. **Actions → Infrastruktur → Run workflow**, als Branch den PR-Branch wählen (vor dem ersten Merge gibt es den Workflow auf `main` noch nicht), sonst `main`. Das übernimmt das Firebase-Projekt und legt Web-App (falls nötig) und die Site `mathe-spickzettel` an.
2. Ist die Site-ID schon vergeben, schlägt der Lauf fehl: dann in `firebase.json` und `infra/variables.tf` einen anderen Namen eintragen (per PR).
3. Danach klappt auch die Vorschau im PR (Deploy-Lauf neu starten), und jeder Push auf `main` nach https://mathe-spickzettel.web.app.

## F. Branch-Schutz für main

1. Repo → **Settings → Branches → Add branch ruleset** (oder „Add rule“).
2. Ziel: Branch `main`.
3. Anhaken: **Require a pull request before merging**, **Require status checks to pass** und dort `Build, Typen, Tests, Architektur` auswählen, **Block force pushes**.
4. Speichern.
