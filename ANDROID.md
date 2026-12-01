# Runway Android

This repository keeps the existing GitHub Pages PWA in `docs/`. The Android app packages those same files with Capacitor; it does not replace the PWA deployment.

## App identity

- Display name: Runway
- Android application ID: `com.blorkstudios.runway`
- Web assets: `docs/`
- Data storage: local device storage (no backend)

## Requirements

Capacitor 9 requires Node.js 24 or newer and Android Studio 2026.1.4 or newer, plus an Android SDK. Android Studio supplies the supported JDK.

## First-time Android setup

From the repository root:

```bash
node --version
npm --version
npm install
npx cap add android
npx cap sync android
npx cap open android
```

In Android Studio, wait for Gradle sync, connect an Android device with USB debugging enabled (or create an emulator), then press Run.

## Updating the Android app after web changes

The PWA remains in `docs/`. After editing it, run:

```bash
npm run cap:sync
```

Then rebuild/run from Android Studio.

## Important data note

The Android app has its own WebView storage and will not automatically share data with the browser-installed PWA. Before first Android testing, export a JSON backup from the existing PWA. Install the Android build, then use Runway's Import/Restore feature to import that backup.

## Release

Use Android Studio's **Build > Generate Signed Bundle / APK...** and choose **Android App Bundle** for Google Play. Keep the upload key and its password backed up securely. Never commit signing keys or passwords to this repository.
