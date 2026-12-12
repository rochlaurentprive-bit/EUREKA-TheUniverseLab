# Eurêka — Le Labo de l'Univers / The Universe Lab

Appli de sciences en 3D, en français (voix belge) et en anglais, pour 3 publics (6-12, 13-15, 16-18 ans), optimisée tablette et smartphone, avec mode stylet.

- `www/` : l'application (un seul `index.html` + voix pré-générées dans `www/voice/`).
- À chaque push sur `main`, GitHub Actions compile l'APK Android (Capacitor) et le publie dans **Releases**.
- L'APK fonctionne hors ligne : three.js est intégré au build.

## Installer l'APK
1. Ouvrir l'onglet **Releases** du dépôt sur la tablette.
2. Télécharger `Eureka-The-Universe-Lab.apk`.
3. Autoriser l'installation depuis cette source si Android le demande.
