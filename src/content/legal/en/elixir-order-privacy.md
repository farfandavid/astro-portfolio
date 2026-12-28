---
lang: en
appSlug: elixir-order
appName: Elixir Order
docType: privacy
title: Privacy Policy — Elixir Order
description: How FarfetchDev collects, uses, stores, and protects information in the Elixir Order Android app (com.aistudio.botiorden.vqmrzx).
packageName: com.aistudio.botiorden.vqmrzx
developer: FarfetchDev
contactEmail: farfetchdev@hotmail.com
lastUpdated: December 21, 2026
summaryPoints:
  - Play Elixir Order completely offline/locally without creating an account.
  - Cloud sync via Firebase Firestore, Google Drive (appDataFolder), and Google Play Games is strictly optional.
  - Displays Google AdMob ads (optional rewarded & paced interstitials) with UMP consent in the EEA, UK, and Switzerland.
  - We do not sell personal data or request camera, microphone, location, or contacts permissions.
---

This Privacy Policy explains how **FarfetchDev** ("we", "us", or "our") collects, uses, stores, and protects information when you use the **Elixir Order** mobile application (package name: `com.aistudio.botiorden.vqmrzx`).

By downloading or using **Elixir Order**, you agree to the practices described in this policy. If you do not agree with this policy, please do not use the application.

## 1. Information We Collect and How It Is Stored

You can play **Elixir Order** completely offline/locally **without creating an account**. The data processed depends on the optional features you choose to use:

### a) Local On-Device Storage (Always Active)

We store your game progress and preferences locally on your device (Room database and `SharedPreferences`), including:

- Adventure level progress, stars earned, best records per bottle count, coins, and available hints.
- Daily Elixir Challenge streaks and results.
- Unlocked and equipped bottle designs and workshop backdrops.
- User preferences: selected language, tutorial completion state, master mute, music volume, sound effects volume, and vibration toggle.

This local data may be backed up automatically via **Android Auto Backup** to your personal Android account, depending on your device settings.

### b) Optional Cloud Sync (Google Sign-In + Firebase Firestore)

If you voluntarily sign in with your Google account, we use **Firebase Authentication** (via Android Credential Manager) and **Cloud Firestore** to sync your progress across devices. Only the following fields are stored in your private profile document (`users/{userId}`):

- Unique user identifier (`userId`) and display name (`displayName`).
- Gameplay stats: `totalWins`, `totalGamesPlayed`, `coins`, `hintsRemaining`, `lastBottleCount`, `doubleCoinsDateKey`, `doubleCoinsUsedToday`.
- Progress & cosmetics: `records`, `adventureLevels`, `cosmeticUnlocks`, `selectedBottleStyle`, `selectedBackdropId`, `soundEnabled`.
- Technical metadata: `schemaVersion`, `createdAt`, `updatedAt`.

We do not sell or share your name, email address, or game progress with third parties for marketing purposes. We never receive or store your Google password.

### c) Optional Google Drive Backup (`appDataFolder`)

If you choose to save or restore a backup in your Google Drive, the app requests only the restricted scope `https://www.googleapis.com/auth/drive.appdata`. This scope grants access **solely** to a single private file (`botiorden_backup.json`) stored in the app's hidden folder inside your own Google Drive. We cannot read or access any other files, photos, or documents in your Drive.

### d) Google Play Games Services v2 (Optional)

If you connect your Google Play Games account, we use official Google Play Games APIs to handle sign-in and save progress snapshots.

### e) Analytics, Diagnostics & Security (Firebase)

To balance difficulty, improve stability, and prevent abuse, the app uses:

- **Firebase Analytics**: collects aggregated gameplay events without sensitive personal content (`match_start`, `match_complete`, `daily_challenge_win`, `hint_used`, `ad_reward_earned`, `cosmetic_unlocked`, `tutorial_completed`, `result_shared`, `in_app_review_requested`).
- **Firebase Crashlytics**: collects crash reports, technical stack traces, non-fatal logs, and basic device metadata (device model, Android OS version, and app version).
- **Firebase App Check**: helps verify that cloud requests originate from the genuine app to protect against automated abuse and fraud.

### f) Advertising & Privacy Consent (Google AdMob & UMP)

**Elixir Order** displays ads served by **Google AdMob**:

- **Optional Rewarded Ads**: shown only when you actively choose to watch one (hint refills, move & time second-chance refill, 2× victory coins, and cosmetic unlock progress).
- **Interstitial Ads**: may appear periodically in Free Mode or after finishing the first 5 Adventure levels (with a 3-minute cooldown between ads).

AdMob and its advertising partners may collect and process your **Android Advertising ID (AAID)**, approximate IP address, ad interaction metrics, and diagnostic device information to serve ads (personalized or non-personalized depending on your consent and region).

In the European Economic Area (EEA), the United Kingdom, and Switzerland, we use **Google User Messaging Platform (UMP)** to obtain your consent before requesting ads. When required by regional law, you can revisit and change your ad privacy choices via **About & Privacy → Ad Privacy** inside the app.

### g) In-App Reviews (Google Play In-App Review)

At selected gameplay milestones, we may present the native Google Play review dialog. The app does not receive or store any review text or rating you submit.

## 2. Device Permissions

The app requests only the minimum permissions necessary to operate:

- `INTERNET`: required for optional cloud sync, Google Drive backups, analytics, crash diagnostics, and ads.
- `VIBRATE`: required for optional subtle haptic feedback when checking bottle orders (can be disabled in *Settings*).

**Elixir Order does NOT request** camera, microphone, GPS location, contacts, phone, SMS, calendar, or photo/storage permissions.

## 3. Data Sharing & Third-Party Policies

We do not sell your personal data. Technical data is processed only by the trusted Google service providers listed above to operate the app:

- [Google Privacy Policy](https://policies.google.com/privacy)
- [Firebase Privacy and Security](https://firebase.google.com/support/privacy)
- [Google AdMob Data Disclosure](https://support.google.com/admob/answer/6128543)
- [Google Play Terms of Service](https://policies.google.com/terms)

## 4. Target Audience & Children's Privacy

**Elixir Order** is intended for a **general audience (ages 13 and older)** and is **not directed to children under 13**. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe a child has provided personal data to us, please contact us at [farfetchdev@hotmail.com](mailto:farfetchdev@hotmail.com) and we will promptly delete it.

## 5. Data Security & Retention

We use reasonable technical safeguards to protect your information:

- All network communications with Firebase, Google Drive, and AdMob are encrypted in transit (**HTTPS/TLS**).
- Firestore database access is governed by strict security rules ensuring each authenticated user can only read and modify their own profile document (`request.auth.uid == userId`), with schema validation and write rate limits.
- Progress data is retained while you keep the app installed or your cloud account active, or until you request deletion.

## 6. Your Rights & Account/Data Deletion

Depending on your jurisdiction (such as **GDPR** in the EEA, **UK GDPR**, or **CCPA/CPRA** in California), you may have the right to access, correct, restrict, object to, port, or delete your personal data.

**How to delete your Elixir Order data:**

1. **Local on-device data:** go to *Device Settings → Apps → Elixir Order → Storage → Clear data*, or uninstall the app.
2. **Private Google Drive backup:** revoke access and delete hidden app data via *Google Account → Security → Third-party apps & services → Elixir Order*, or *Google Drive → Settings → Manage apps*.
3. **Google Play Games data:** remove saved game data in the *Google Play Games app → Settings → Your data → Delete Play Games account & data*.
4. **Cloud account & Firestore profile:**
   - You can sign out anytime from the account icon inside the app (*Sign Out*).
   - To request **permanent deletion** of your Firebase Auth account and Firestore cloud profile, email [farfetchdev@hotmail.com](mailto:farfetchdev@hotmail.com) with the subject `Data Deletion Request - Elixir Order` and include the Google email address used to sign in. We will complete the deletion within **30 days** and send confirmation.
5. **Advertising preferences:**
   - Inside the app: *Main Menu → Settings → About & Privacy → Ad Privacy* (where regionally required).
   - On Android: *Settings → Google → Ads* (to reset or delete your Advertising ID).

## 7. International Data Transfers

Google services (Firebase, Google Drive, Play Games, and AdMob) may process information on servers outside your country of residence in accordance with Google's applicable legal transfer safeguards (such as Standard Contractual Clauses).

## 8. Changes to This Privacy Policy

We may update this Privacy Policy periodically to reflect app updates or legal requirements. The current version will always be available on this page with the **Last updated** date shown at the top.

## 9. Contact Us

If you have questions, privacy concerns, or data requests, please contact:

- **Developer:** FarfetchDev
- **Email:** [farfetchdev@hotmail.com](mailto:farfetchdev@hotmail.com)
- **App:** Elixir Order (`com.aistudio.botiorden.vqmrzx`)
