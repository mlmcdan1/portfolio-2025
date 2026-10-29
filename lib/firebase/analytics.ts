import { analyticsConfigured, getFirebaseApp } from "./client";

const ANALYTICS_CONSENT_KEY = "portfolio-contact-analytics-v1";
let analyticsPromise: Promise<{ sdk: typeof import("firebase/analytics"); instance: import("firebase/analytics").Analytics }> | undefined;
function getContactAnalytics() {
  analyticsPromise ??= (async () => {
    const [app, sdk] = await Promise.all([getFirebaseApp(), import("firebase/analytics")]);
    if (!await sdk.isSupported()) throw new Error("Analytics is unavailable in this browser.");
    const instance = sdk.initializeAnalytics(app, { config: {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
    } });
    return { sdk, instance };
  })();
  return analyticsPromise;
}
export function analyticsAllowed() {
  try { return localStorage.getItem(ANALYTICS_CONSENT_KEY) !== "denied"; } catch { return false; }
}

export async function trackContactEvent(name: string, parameters: Record<string, string | number> = {}) {
  if (!analyticsConfigured || !analyticsAllowed()) return;
  try {
    const { sdk, instance } = await getContactAnalytics();
    if (!analyticsAllowed()) return;
    sdk.setConsent({ analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    sdk.setAnalyticsCollectionEnabled(instance, true);
    sdk.logEvent(instance, name, { page_path: "/contact", ...parameters });
  } catch { /* Analytics must never prevent recording or playback. */ }
}
