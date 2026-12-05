variable "project_id" {
  description = "ID des Google-Cloud-/Firebase-Projekts (GitHub-Variable FIREBASE_PROJECT_ID)."
  type        = string
}

variable "region" {
  description = "Standardregion."
  type        = string
  default     = "europe-west3"
}

# Muss mit "site" in firebase.json übereinstimmen (prüft scripts/check-architecture.mjs).
variable "site_id" {
  description = "Hosting-Site, ergibt die Adresse <site_id>.web.app."
  type        = string
  default     = "mathe-spickzettel"
}
