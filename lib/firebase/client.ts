import type { FirebaseApp } from "firebase/app";

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export const firebaseConfigured = Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);
export const analyticsConfigured = firebaseConfigured && Boolean(config.measurementId);
export const voiceMailboxEnabled = firebaseConfigured && process.env.NEXT_PUBLIC_FIREBASE_VOICE_ENABLED === "true";
let appPromise: Promise<FirebaseApp> | undefined;

export function getFirebaseApp() {
  if (!firebaseConfigured) throw new Error("The voice mailbox isn’t available yet. Please email Matthew instead.");
  appPromise ??= import("firebase/app").then(async ({ getApps, initializeApp }) => {
    const app = getApps().find((item) => item.name === "portfolio-contact") ?? initializeApp(config, "portfolio-contact");
    const key = process.env.NEXT_PUBLIC_FIREBASE_APPCHECK_SITE_KEY;
    if (key) {
      const { initializeAppCheck, ReCaptchaEnterpriseProvider } = await import("firebase/app-check");
      initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(key), isTokenAutoRefreshEnabled: true });
    }
    return app;
  });
  return appPromise;
}

export async function getFirebaseServices() {
  const [app, { getAuth }, { getFirestore }] = await Promise.all([
    getFirebaseApp(), import("firebase/auth"), import("firebase/firestore"),
  ]);
  return { auth: getAuth(app), db: getFirestore(app) };
}
