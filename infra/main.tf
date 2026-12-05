# Firebase-Projekt und Hosting-Site als Code.
# Wird nur über die Pipeline angewendet (.github/workflows/infra.yml), nie lokal.

terraform {
  required_version = ">= 1.8"
  required_providers {
    google-beta = {
      source  = "hashicorp/google-beta"
      version = ">= 6.0, < 8.0"
    }
  }
  # Bucket kommt aus der Pipeline: -backend-config="bucket=..."
  backend "gcs" {
    prefix = "mathe-spickzettel"
  }
}

provider "google-beta" {
  project               = var.project_id
  region                = var.region
  user_project_override = true
  billing_project       = var.project_id
}

locals {
  services = [
    "firebase.googleapis.com",
    "firebasehosting.googleapis.com",
    "serviceusage.googleapis.com",
    "cloudresourcemanager.googleapis.com",
  ]
}

resource "google_project_service" "apis" {
  provider           = google-beta
  for_each           = toset(local.services)
  service            = each.value
  disable_on_destroy = false
}

resource "google_firebase_project" "this" {
  provider   = google-beta
  project    = var.project_id
  depends_on = [google_project_service.apis]
}

resource "google_firebase_web_app" "app" {
  provider     = google-beta
  project      = var.project_id
  display_name = "Mathe-Spickzettel"
  depends_on   = [google_firebase_project.this]
}

# Eigene sprechende Adresse: https://<site_id>.web.app
resource "google_firebase_hosting_site" "app" {
  provider = google-beta
  project  = var.project_id
  site_id  = var.site_id
  app_id   = google_firebase_web_app.app.app_id
}
