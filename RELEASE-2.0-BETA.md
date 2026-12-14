# EURÊKA 2.0.0-beta.1 — Ultimate Edition
Base: archive 1.0.0 candidate, not the deployed GitHub branch.

- Offline 128×128 procedural surface textures for rock, terrain and structures in both worlds.
- Additional miniature vegetation and luminous architectural details on the nine planets and peripheral lab exhibits.
- Deduplicated geometry, material and texture disposal on theme/mission changes.
- Android versionCode 20001; versionName 2.0.0-beta.1.
- Existing scientific simulations and voice files unchanged.

## Verification
`npm test` passed with static checks and test doubles. No real WebGL, Android build, or device testing. Professional GLB characters, individual lab redesigns and full qualification are not delivered in this beta.

## Build
Integrate changes into the development branch, retaining any device-build fixes. Run `npm ci`, `npm test`, `npm run prepare-web` and GitHub Actions Build Android APK. Check both themes, mission navigation, offline audio, repeated theme switching and memory use on device. Android debug APK signing may differ from the installed build; preserve progress before uninstalling.
