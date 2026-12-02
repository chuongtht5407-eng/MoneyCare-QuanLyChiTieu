import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
  AppCheck,
} from 'firebase/app-check';

function readEnv(getter: () => string | undefined): string {
  try {
    return getter() || '';
  } catch {
    return '';
  }
}

const isDevMode = (() => {
  try {
    return Boolean(import.meta.env.DEV);
  } catch {
    return false;
  }
})();

const firebaseConfig = {
  apiKey: readEnv(() => import.meta.env.VITE_FIREBASE_API_KEY),
  authDomain: readEnv(() => import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: readEnv(() => import.meta.env.VITE_FIREBASE_PROJECT_ID),
  storageBucket: readEnv(() => import.meta.env.VITE_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: readEnv(() => import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID),
  appId: readEnv(() => import.meta.env.VITE_FIREBASE_APP_ID),
};

const appCheckSiteKey =
  readEnv(() => import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY) ||
  readEnv(() => import.meta.env.VITE_RECAPTCHA_SITE_KEY);

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.apiKey !== 'your_api_key_here'
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let appCheck: AppCheck | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);

    // Enable App Check Debug Mode ONLY in local Vite dev mode; never bundled in production
    if (isDevMode) {
      const customDebugToken = readEnv(() => import.meta.env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN);
      if (customDebugToken) {
        (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN: string }).FIREBASE_APPCHECK_DEBUG_TOKEN = customDebugToken;
      } else {
        (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN: boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
      }
    }

    if (appCheckSiteKey) {
      appCheck = initializeAppCheck(app, {
        provider: new ReCaptchaEnterpriseProvider(appCheckSiteKey),
        isTokenAutoRefreshEnabled: true,
      });
    }
  } catch (error) {
    console.warn('Firebase / App Check initialization warning:', error);
  }
}

export { app, auth, db, appCheck };
