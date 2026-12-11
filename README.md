# EUREKA – The Universe Lab

Premier laboratoire d'EUREKA : **Labo Génome**, simulateur 3D de mutations d'ADN pour Android : modifie une double hélice base par base, provoque des mutations et regarde naître la créature — ou le dinosaure — que ce génome fabrique.

## Fonctionnalités

- Double hélice 3D de 60 paires de bases, 10 gènes, créature générée en direct
- Substitutions, insertions, délétions, irradiation, annulation
- Mode Dinosaure (cou, posture, plumes, ornements) et 7 dinosaures prêts à muter
- Bestiaire et croisements entre créatures
- Mode Découverte : 9 expériences guidées pour comprendre l'ADN
- Rendu avec halo lumineux, reflets et ombres, qualité éco automatique
- Fonctionne entièrement hors ligne

## Installer l'APK

1. Ouvre la page [Releases](../../releases/latest) depuis le téléphone Android.
2. Télécharge **EUREKA.apk**.
3. Autorise l'installation depuis le navigateur si Android le demande, puis installe.

## Compilation

Chaque push sur `main` lance GitHub Actions, qui compile l'APK et publie une nouvelle version dans *Releases*.

Le simulateur lui-même est dans `app/src/main/assets/web/` : une page HTML autonome avec three.js r128 et les polices embarqués.

### Signature

La clé de signature est conservée d'une compilation à l'autre dans le cache de GitHub Actions : chaque nouvelle version s'installe par-dessus la précédente. Si le cache expire (après 7 jours sans compilation), il faudra désinstaller une fois. Pour une clé définitive, ajoute les secrets `KEYSTORE_B64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` et `KEY_PASSWORD` dans *Settings › Secrets and variables › Actions*.
