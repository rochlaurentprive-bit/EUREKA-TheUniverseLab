# Eurêka — Le Labo de l'Univers / The Universe Lab

Appli de sciences en 3D, en français (voix belge) et en anglais, pour 3 publics (6-12, 13-15, 16-18 ans), optimisée tablette et smartphone, avec mode stylet.

- `www/` : l'application (un seul `index.html` + voix pré-générées dans `www/voice/`).
- À chaque push sur `main`, GitHub Actions compile l'APK Android (Capacitor) et le publie dans **Releases**.
- L'APK fonctionne hors ligne : three.js est intégré au build.

## Installer l'APK
1. Ouvrir l'onglet **Releases** du dépôt sur la tablette.
2. Télécharger `Eureka-The-Universe-Lab.apk`.
3. Autoriser l'installation depuis cette source si Android le demande.

## Dual World — prototype 0.21.1
- Choix initial et changement depuis la galaxie ou les réglages.
- Les données `eureka.v1` restent communes; seul `world` est ajouté.
- Les couches décoratives 3D sont créées et libérées lors du changement.
- `eureka-dual-world` déclenche un APK de test dans Actions > Artifacts; aucune release publique depuis cette branche.
- Validation locale: syntaxe JavaScript uniquement. Installation npm et test Android à effectuer.
- Restent à réaliser: décors spécifiques à chaque expérience, avatars, musique originale, optimisation et tests sur appareil.

## 0.21.2 — Immersion 3D
- Décors périphériques de laboratoire persistants entre missions, sans modification de la géométrie scientifique.
- Tenues et couleurs des guides Lina/Max adaptées au monde; libération des ressources lors du remplacement du guide.
- Décors désactivés en mode économie ou qualité automatique basse.
- CI: installation verrouillée `npm ci` et contrôle syntaxique `npm test` avant compilation.
- Contrôles statiques uniquement; rendu navigateur, performance et APK non validés localement (dépendances indisponibles).

## 0.22.0 — Cinematic Experience
- Transitions de navigation et de changement de monde, récompenses animées (sans modification du score), respect de la préférence de mouvement réduit pour ces nouveaux effets.
- Menus thématiques, accessoires 3D feuille/cristal pour les guides.
- Deux boucles musicales originales synthétisées, locales et désactivées par défaut. Activation dans Réglages ; lecture limitée à la galaxie, hors modal et bulle du guide. Générateur facultatif `scripts/generate-music.py`.
- Tests : `npm test` (syntaxe), `scripts/test-cinematic.html` (servir le dépôt par HTTP ; test navigateur isolé, audio simulé). APK et application complète non validés : dépendances npm absentes du cache local.

## 0.23.0 — Ultimate 3D
- Neuf dioramas procéduraux par univers : cristaux, leviers, éoliennes, prismes, observatoires orbitaux, arbres, cascades, polyèdres et tours technologiques.
- Animations continues, matériaux spécifiques aux deux mondes, aucun asset externe. Décors masqués en qualité basse ; nouvelles animations arrêtées si mouvement réduit.
- Les dioramas sont décoratifs et ne modifient pas les simulations scientifiques. Les laboratoires conservent leurs décors 0.22.0.
- Contrôles syntaxiques et test de construction avec doublures Three.js ; rendu WebGL et APK à valider sur appareil.

## 0.24.0 — Living Characters
- Male guide: Max in Enchanted World, Felix in K-Pop Universe. Onboarding, settings and introduction follow the selected world in FR/EN.
- Original procedural Felix: platinum hair, freckles, silver accessories and dark outfit. Existing voice selection retained; new introduction uses device TTS when no matching recording exists. No celebrity voice clone.
- Existing blinking, mouth movement and waving retained; subtle speaking gestures added. Mouth movement is not phoneme-based lip sync.
- No Android or real WebGL validation in this iteration.

### 0.25.0 — Immersive Science
Peripheral discipline-specific 3D exhibits in both worlds, separate from the experiment root. Exhibits are omitted for large or floorless experiments and hidden in eco mode. No changes to scientific logic or mission data. Tests use scene doubles; Android and actual WebGL rendering still require validation.

### 0.26.0 — Premium Experience
- Illustrated offline world cards and themed onboarding copy.
- Shared science passport with per-age mission counts, stars, XP and mastery medals derived from existing progress (no migration).
- Original short guide celebration on three-star K-Pop results; skipped in eco/reduced-motion mode.
- Run `npm test` for static and simulated tests. Android build: push to `eureka-dual-world` or dispatch the Android workflow, then download the Eureka-APK artifact. Device testing remains required.
