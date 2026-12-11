export interface UtmAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  landing_path?: string;
  captured_at?: string;
}

const UTM_STORAGE_KEY = "vp_marketing_utm_v1";
const TRACKED_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
] as const;

export function captureUtmFromWindow(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const incoming: UtmAttribution = {};
    let hasAny = false;

    for (const key of TRACKED_KEYS) {
      const val = params.get(key)?.trim();
      if (val) {
        incoming[key] = val.slice(0, 120);
        hasAny = true;
      }
    }

    if (!hasAny) return;

    const existing = getStoredUtmAttribution() || {};
    const merged: UtmAttribution = {
      ...existing,
      ...incoming,
      landing_path: existing.landing_path || window.location.pathname.slice(0, 160),
      captured_at: existing.captured_at || new Date().toISOString(),
    };

    window.localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function getStoredUtmAttribution(): UtmAttribution | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UtmAttribution;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}
