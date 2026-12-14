# Eurêka 2.0 — Ultimate candidate

Based on beta.2. Adds animated water and illuminated towers to shared planetary and peripheral lab scenery. Android version 2.0.0 (20010); workflow accepts eureka-ultimate. Existing content and storage key preserved.

## Validation
Run `npm ci`, `npm test`, `npm run prepare-web`, `npx cap add android`, `npx cap sync android`, then `cd android && ./gradlew assembleDebug` (JDK 17, Android SDK). Alternatively push the source to eureka-ultimate and inspect GitHub Actions. Debug APK is not a signed production release.

## Remaining work
Professional fully rigged characters, individual redesign and scientific validation of all 133 labs, real WebGL and Android testing, performance measurements, signed AAB. This candidate is not a qualified Ultimate release. Do not overwrite the original main branch. Preserve any remote build fixes when merging.
