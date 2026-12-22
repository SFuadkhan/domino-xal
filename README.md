# Domino xal

Domino score tracker: one offline web page, wrapped as an Android app with Capacitor.

- `src/index.html` is the page to edit. `www/index.html` is generated from it.
- `npm run build` rebuilds the web page. `npm run sync` also copies it into `android/`.

## Build the APK on GitHub

1. Push this folder to a GitHub repository, on the `main` branch.
2. Open the Actions tab and wait for the "APK" run to finish.
3. Open the run, download `domino-xal-apk`, and unzip it to get `app-debug.apk`.

## Build it on your computer

Needs Node 24, JDK 21 and Android Studio.

    npm ci
    npm run sync
    npx cap open android

Then choose Build > Build APK(s) in Android Studio.

`android/app/debug.keystore` is a test key that keeps every build installable over the last one.
Google Play needs a separate release key, which should never be committed.
