# School Management System V5.4.3 — Android Login Fix

This release specifically hardens the Android/Capacitor login flow.

## What changed
- The app opens the dashboard immediately after successful authentication.
- IndexedDB/local-storage writes no longer block the login transition.
- Dashboard rendering is guarded so a dashboard rendering exception cannot leave the login screen stuck.
- SessionStorage failures are non-fatal.
- Login audit persistence runs in the background.
- WebCrypto/PBKDF2/SHA-256 fallback remains available for Android WebViews.
- Version bumped to 5.4.3 while keeping the same Android application ID so this is an update, not a separate app.

## Android build
Run `npm install`, then `npm run build:web`, then `npx cap add android` if needed, then `npx cap sync`, and build the Android APK/AAB through Android Studio or Appflow.

The school database remains local/offline.
