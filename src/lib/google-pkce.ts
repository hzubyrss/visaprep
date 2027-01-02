"use client";

import { getOrCreateDeviceId } from "./api";
import { writeSavedCouponCode } from "./plans";
import { savePendingReferral } from "./referral";

const PKCE_STORAGE_KEY = "vp_google_pkce_v1";

export interface StoredGooglePkceState {
  verifier: string;
  nextParam?: string | null;
  visaParam?: string;
  planParam?: string;
  couponCode?: string;
  croExperiment?: string;
  referralCode?: string;
  partnerLeadToken?: string;
  createdAt: number;
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function generatePkcePair(): Promise<{
  verifier: string;
  challenge: string;
}> {
  const randomBytes = new Uint8Array(32);
  window.crypto.getRandomValues(randomBytes);
  const verifier = base64UrlEncode(randomBytes);
  const digest = await window.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(verifier),
  );
  const challenge = base64UrlEncode(new Uint8Array(digest));
  return { verifier, challenge };
}

export function readStoredGooglePkce(): StoredGooglePkceState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(PKCE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredGooglePkceState;
    if (!parsed?.verifier || Date.now() - (parsed.createdAt || 0) > 15 * 60 * 1000) {
      window.sessionStorage.removeItem(PKCE_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearStoredGooglePkce(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(PKCE_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export async function startVisaPrepGoogleSignIn(options: {
  nextParam?: string | null;
  visaParam?: string;
  planParam?: string;
  couponCode?: string;
  croExperiment?: string;
  referralCode?: string;
  partnerLeadToken?: string;
}): Promise<void> {
  const { verifier, challenge } = await generatePkcePair();

  const normalizedCoupon = options.couponCode?.trim().toUpperCase() || undefined;
  const normalizedRef = options.referralCode?.trim().toUpperCase() || undefined;

  if (normalizedCoupon) {
    writeSavedCouponCode(normalizedCoupon);
  }
  if (normalizedRef) {
    savePendingReferral(normalizedRef, "visaprep", "web_link");
  }

  const statePayload: StoredGooglePkceState = {
    verifier,
    nextParam: options.nextParam ?? null,
    visaParam: options.visaParam?.trim() || undefined,
    planParam: options.planParam?.trim() || undefined,
    couponCode: normalizedCoupon,
    croExperiment: options.croExperiment?.trim() || undefined,
    referralCode: normalizedRef,
    partnerLeadToken: options.partnerLeadToken?.trim() || undefined,
    createdAt: Date.now(),
  };

  window.sessionStorage.setItem(PKCE_STORAGE_KEY, JSON.stringify(statePayload));

  const returnUrl = new URL(window.location.pathname, window.location.origin);
  if (options.nextParam) {
    returnUrl.searchParams.set("next", options.nextParam);
  }
  if (options.visaParam?.trim()) {
    returnUrl.searchParams.set("visa", options.visaParam.trim());
  }
  if (options.planParam?.trim()) {
    returnUrl.searchParams.set("plan", options.planParam.trim());
  }
  if (normalizedCoupon) {
    returnUrl.searchParams.set("coupon", normalizedCoupon);
  }
  if (normalizedRef) {
    returnUrl.searchParams.set("ref", normalizedRef);
  }
  if (options.croExperiment?.trim()) {
    returnUrl.searchParams.set("cro", options.croExperiment.trim());
  }

  const tz =
    typeof Intl !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
      : "UTC";

  const query = new URLSearchParams({
    app_scope: "visa_interview",
    client_type: "web",
    return_url: returnUrl.toString(),
    code_challenge: challenge,
    code_challenge_method: "S256",
    device_id: getOrCreateDeviceId(),
    timezone: tz,
  });

  if (normalizedRef) {
    query.set("referral_code", normalizedRef);
    query.set("referral_source", "web_link");
  }
  if (normalizedCoupon) {
    query.set("coupon_code", normalizedCoupon);
  }
  if (options.partnerLeadToken?.trim()) {
    query.set("partner_lead_token", options.partnerLeadToken.trim());
  }

  window.location.assign(
    `${window.location.origin}/api/v1/auth/google/redirect?${query.toString()}`,
  );
}
