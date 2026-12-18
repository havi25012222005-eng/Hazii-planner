# Hazii Planner

A cute personal planner: monthly calendar, daily to-do list, study tracker and diary.
Runs in any browser and installs on a phone like a normal app.

## Use it on your phone (full screen, no browser bar)
1. Turn on GitHub Pages: repo **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
2. Open `https://<your-username>.github.io/Hazii-planner/` in **Safari** (iPhone) or **Chrome** (Android).
3. iPhone: **Share → Add to Home Screen**. Android: **menu → Install app / Add to Home screen**.
4. Open Hazii from the home screen: it now opens full screen as its own app.

## Turn on sync (phone + laptop share the same data)
Without this, each device keeps its own data. Sync uses a free Firebase project that only you can read.

1. Go to https://console.firebase.google.com → **Add project** (any name, Analytics off).
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable → Save**.
3. **Build → Firestore Database → Create database** (production mode, any region), then open the **Rules** tab, paste this and **Publish**:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid}/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```
4. **Project settings (gear) → General → Your apps → Web app (`</>`)** → register an app → copy the `firebaseConfig` values.
5. Put `apiKey`, `authDomain`, `projectId`, `appId` into `firebase-config.js`, commit and push.
6. In the app: **⚙ Settings → Create account** (email + password). On your other device, open the app and use **Sign in** with the same account.

Every day and every event is stored as its own cloud item. If you edit the same item on two devices, the most recent edit wins.
Data is still saved on the device first, so the app keeps working offline and syncs when you are back online.

## Files
- `index.html` – the whole app
- `manifest.webmanifest`, `sw.js`, `icons/` – make it installable and usable offline
- `firebase-config.js` – your sync settings

## Accounts, themes and Gym

- **Accounts:** open ⚙ Settings → create an account (email + password, optional name). Each account has its own private data, synced across devices. Signing out clears the data from that device only.
- **Themes:** ⚙ Settings → Appearance. Matcha Strawberry, Lavender Milk, Ocean Breeze, Peach Sunset, Cocoa Café, Midnight Berry. Your choice is saved to your account.
- **Gym tab:** weekly workout plan and exercise log, steps, cardio minutes, meals (kcal and protein), daily goals and a 7-day chart. Steps are typed in manually; a web app cannot read the phone pedometer.

## Mailbox, reminders and alarms

- **Diary tab → Letters:** write a letter to your future self and pick a delivery date (e.g. end of next year). It stays sealed until that day, then you can open it. Letters sync with your account.
- **Reminders:** every event can ring at its start or 5 min to 1 day before. An alarm screen with sound and vibration appears (Snooze 5 min or Dismiss). Settings → Notifications & alarms lets you allow notifications, mute the sound and test the alarm.
- **Add to phone calendar:** event and letter dates can be exported as .ics with a built-in alert, so your phone rings even when the app is closed.

## Water tracker

To-do tab → 💧 row of 8 glasses with the suggested time and amount under each. Tap a glass to fill it with the theme's pink; tap again to undo. Saved per day and synced.
