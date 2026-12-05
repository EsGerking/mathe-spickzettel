# Vorhandenes übernehmen statt neu anlegen (OpenTofu import-Blöcke).
# Ein Import für etwas, das schon im Stand steht, ändert nichts.

# Das Firebase-Projekt wurde in der Konsole angelegt (einrichtung.md, A).
import {
  to = google_firebase_project.this
  id = "projects/${var.project_id}"
}

# Ist die Projekt-ID gleich der Site-ID, gibt es die Site schon als Standard-Site.
import {
  for_each = var.project_id == var.site_id ? toset([var.site_id]) : toset([])
  to       = google_firebase_hosting_site.app
  id       = "projects/${var.project_id}/sites/${each.value}"
}

# Wurde in der Konsole schon eine Web-App registriert, ihre App-ID als
# GitHub-Variable FIREBASE_WEB_APP_ID setzen, dann wird sie übernommen.
import {
  for_each = var.existing_web_app_id == "" ? toset([]) : toset([var.existing_web_app_id])
  to       = google_firebase_web_app.app
  id       = "projects/${var.project_id}/webApps/${each.value}"
}
