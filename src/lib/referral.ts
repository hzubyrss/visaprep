export type ReferralAppId = "galkar" | "visaprep";

export interface PendingReferralAttribution {
  code: string;
  appId?: ReferralAppId | null;
  source: "web_link" | "deep_link" | "manual_code";
  capturedAt: number;
}

const STORAGE_PREFIX = "vp_pending_referral_v1_";
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export function scopeToReferralApp(scope: string): ReferralAppId {
  return scope === "english_translator" ? "galkar" : "visaprep";
}

export function referralAppToScope(appId: ReferralAppId): "english_translator" | "visa_interview" {
  return appId === "galkar" ? "english_translator" : "visa_interview";
}

export function savePendingReferral(
  code: string,
  appId: ReferralAppId,
  source: PendingReferralAttribution["source"] = "web_link"
): void {
  if (typeof window === "undefined") return;
  const normalized = code.trim().toUpperCase();
  if (!normalized) return;

  const entry: PendingReferralAttribution = {
    code: normalized,
    appId,
    source,
    capturedAt: Date.now(),
  };

  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${appId}`, JSON.stringify(entry));
    window.sessionStorage.setItem(`${STORAGE_PREFIX}${appId}`, JSON.stringify(entry));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

export function loadPendingReferral(appId: ReferralAppId): PendingReferralAttribution | null {
  if (typeof window === "undefined") return null;
  const key = `${STORAGE_PREFIX}${appId}`;
  try {
    const raw = window.sessionStorage.getItem(key) || window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingReferralAttribution;
    if (!parsed?.code || typeof parsed.capturedAt !== "number") return null;
    if (Date.now() - parsed.capturedAt > MAX_AGE_MS) {
      clearPendingReferral(appId);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearPendingReferral(appId: ReferralAppId): void {
  if (typeof window === "undefined") return;
  const key = `${STORAGE_PREFIX}${appId}`;
  try {
    window.localStorage.removeItem(key);
    window.sessionStorage.removeItem(key);
  } catch {
    // Ignore storage restriction
  }
}
