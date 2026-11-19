"use client";

// Cookie consent, kept in localStorage.
// Stored value: "all" | "essential" | "analytics" (analytics only) | "ads" (advertising only).

const COOKIE_KEY = "suuper-cookie";
export type Consent = "all" | "essential" | "analytics" | "ads" | "";

const listeners = new Set<() => void>();
export const subscribeConsent = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

/** The visitor's choice, or "" when they haven't chosen yet. */
export const consentValue = (): Consent => {
  try {
    return (localStorage.getItem(COOKIE_KEY) ?? "") as Consent;
  } catch {
    return "";
  }
};

export const analyticsAllowed = (c: Consent) => c === "all" || c === "analytics";
export const adsAllowed = (c: Consent) => c === "all" || c === "ads";

export function saveConsent(analytics: boolean, ads: boolean) {
  const before = consentValue();
  const value: Consent = analytics && ads ? "all" : analytics ? "analytics" : ads ? "ads" : "essential";
  try {
    localStorage.setItem(COOKIE_KEY, value);
  } catch {}
  listeners.forEach((cb) => cb());
  // Trackers that already loaded can't be unloaded; reload so a withdrawn choice takes effect.
  if ((analyticsAllowed(before) && !analytics) || (adsAllowed(before) && !ads)) location.reload();
}

// "Cookie preferences" links anywhere on the page reopen the dialog.
const openListeners = new Set<() => void>();
export const onOpenPreferences = (cb: () => void) => {
  openListeners.add(cb);
  return () => {
    openListeners.delete(cb);
  };
};
export const openPreferences = () => openListeners.forEach((cb) => cb());
