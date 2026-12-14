# EURÊKA Dual World 1.0.0 — candidate Android

Base : archive Dual World 0.26.0. Le ZIP main fourni le 14 décembre contient le code original sans modules Dual World ; aucune correction éventuelle de la branche Android Beta n'a pu être récupérée. Ne pas écraser les corrections de compilation de cette branche sans comparaison Git.

## Changements
- Version npm et lockfile 1.0.0 ; version Android configurée dans CI.
- Emblèmes 3D déterministes par mission, dans les décors périphériques compatibles (hors mode économie et expériences sans sol ou volumineuses). Aucun changement des simulations scientifiques.
- Collection de neuf trophées à quatre niveaux, calculée depuis le passeport existant, sans nouvelle sauvegarde. Affichage 2D stylisé.
- Focus clavier visible.
- Deux univers, Felix/Max/Lina, audio et progression conservés.

## Installation
Sur une copie de la branche eureka-dual-world, comparer les fichiers de cette archive et conserver les corrections Android déjà validées. Commit puis push. Dans GitHub Actions, ouvrir Build Android APK, choisir la branche et Run workflow si nécessaire. Télécharger l'artifact Eureka-APK. Il s'agit d'un APK debug, pas d'une release signée pour distribution publique. Une signature différente peut empêcher la mise à jour ; ne pas désinstaller l'application sans sauvegarde de la progression.

## Tests
`npm test` : six suites réussies (syntaxe, scènes planétaires simulées, personnages, laboratoires simulés, passeport, identité et trophées). `npm ci --offline --ignore-scripts` : échec ENOTCACHED (yauzl). Aucun rendu WebGL réel ni APK compilé ici. Tester démarrage hors ligne, FR/EN, trois âges, changement de monde, voix, 133 missions, sauvegarde et mise à jour Android. La refonte artistique individuelle des simulations, modèles articulés texturés et qualification finale restent à réaliser. Le numéro 1.0.0 désigne une candidate, pas une certification de qualité finale.
