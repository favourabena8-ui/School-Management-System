# Mobile Login Fix — V5.4.3

This release fixes the Android/iOS login transition for WebView builds.

## What was fixed

1. **WebCrypto compatibility:** the login verifier no longer assumes `crypto.subtle` is available. It uses WebCrypto when available and includes an offline JavaScript SHA-256 fallback for the initial/legacy SHA-256 administrator password.
2. **PBKDF2 compatibility:** PBKDF2 accounts continue to use WebCrypto where supported. Accounts created on a device without WebCrypto use the SHA-256 fallback instead of leaving the login promise unresolved.
3. **Login transition:** the app now opens the Administrator dashboard immediately after successful authentication. The audit/database save no longer blocks the screen transition.
4. **Login error handling:** authentication exceptions are caught and displayed instead of silently leaving the user on the login screen.

## First login

- Username: `admin`
- Password: `Admin@123`

## Rebuild requirement

The already-installed APK does not contain this fix. Generate a new Android build from this V5.4.3 source package and install the new APK/AAB.
