import { getStoredUtmAttribution } from "@/lib/utm";

export const GTM_CONTAINER_ID =
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-K8PVG4CV";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    google_tag_manager?: Record<string, unknown>;
  }
}

function dispatchToGtagWhenReady(
  event: string,
  payload: Record<string, unknown>,
  attempt = 0,
): void {
  if (typeof window === "undefined") return;
  const gtmReady = Boolean(window.google_tag_manager);
  if (typeof window.gtag === "function" && (gtmReady || attempt >= 8)) {
    window.gtag("event", event, payload);
    return;
  }
  if (attempt < 8) {
    window.setTimeout(() => dispatchToGtagWhenReady(event, payload, attempt + 1), 250);
  } else if (typeof window.gtag === "function") {
    window.gtag("event", event, payload);
  }
}

export function pushDataLayerEvent(
  event: string,
  params: Record<string, unknown> = {},
): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    const utm = getStoredUtmAttribution();
    const enrichedParams: Record<string, unknown> = {
      ...(utm
        ? {
            utm_source: utm.utm_source,
            utm_medium: utm.utm_medium,
            utm_campaign: utm.utm_campaign,
            utm_term: utm.utm_term,
          }
        : {}),
      ...params,
    };

    // 1. Push standard GTM dataLayer object for GTM custom event triggers
    window.dataLayer.push({
      event,
      ...enrichedParams,
    });

    // 2. Also emit directly to gtag() once GTM initializes G-D8FBD7YEMP so GA4 receives
    // every conversion event even when GTM has zero manual Custom Event triggers configured
    if (event !== "virtual_page_view") {
      dispatchToGtagWhenReady(event, enrichedParams);
    }
  } catch {
    // Ignore analytics errors in restricted browser environments
  }
}

export function trackSampleQuestionSelected(
  visaType: string,
  visaLabel: string,
): void {
  if (typeof window === "undefined") return;
  const payload = {
    visa_type: visaType,
    visa_label: visaLabel,
    experiment: "sample-visa-question",
  };
  try {
    window.gtag?.("event", "sample_question_selected", payload);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "sample_question_selected",
      ...payload,
    });
  } catch {
    // Ignore analytics errors in restricted browser environments
  }
}

export function trackTrialSignupCompleted(params: {
  method?: string;
  hasReferral?: boolean;
  experiment?: string;
  visaType?: string;
} = {}): void {
  if (typeof window === "undefined") return;
  const payload: Record<string, unknown> = {
    method: params.method || "email_otp",
    has_referral_code: Boolean(params.hasReferral),
    ...(params.experiment ? { experiment: params.experiment } : {}),
    ...(params.visaType ? { visa_type: params.visaType } : {}),
  };
  try {
    window.gtag?.("event", "trial_signup_completed", payload);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "trial_signup_completed",
      ...payload,
    });
  } catch {
    // Ignore analytics errors in restricted browser environments
  }
}

export function trackOtpRequested(mode: "login" | "register"): void {
  pushDataLayerEvent("otp_code_requested", {
    auth_mode: mode,
    method: "email_otp",
  });
}

export function trackAuthCompleted(
  isNewSignup: boolean,
  hasReferral: boolean,
  croContext?: { experiment?: string; visaType?: string; method?: string },
): void {
  const authMethod = croContext?.method || "email_otp";
  pushDataLayerEvent(isNewSignup ? "sign_up" : "login", {
    method: authMethod,
    has_referral_code: hasReferral,
  });
  if (isNewSignup) {
    trackTrialSignupCompleted({
      method: authMethod,
      hasReferral,
      experiment: croContext?.experiment,
      visaType: croContext?.visaType,
    });
  }
}

export function resolveAnalyticsVisaTrack(input: {
  countrySlug?: string | null;
  countryIso?: string | null;
  visaSlug?: string | null;
  categorySlug?: string | null;
  title?: string | null;
}): string {
  const visa = (input.visaSlug || "").trim().toLowerCase().replace(/-/g, "_");
  const country = (input.countryIso || input.countrySlug || "")
    .trim()
    .toLowerCase()
    .replace(/-/g, "_");

  if (visa) {
    if (country === "us" || country === "usa" || country === "united_states") {
      return visa.startsWith("us_") ? visa : `us_${visa}`;
    }
    if (country === "gb" || country === "uk" || country === "united_kingdom") {
      return visa.startsWith("uk_") ? visa : `uk_${visa}`;
    }
    if (country === "au" || country === "australia") {
      return visa.startsWith("australia_") ? visa : `australia_${visa}`;
    }
    if (country) {
      return `${country}_${visa}`;
    }
    return visa;
  }

  const titleLower = (input.title || "").toLowerCase();
  if (titleLower.includes("b1/b2") || titleLower.includes("b1-b2")) return "us_b1_b2";
  if (titleLower.includes("f-1") || titleLower.includes("f1")) return "us_f1";
  if (titleLower.includes("h-1b") || titleLower.includes("h1b")) return "us_h1b";
  if (titleLower.includes("uk")) return "uk_student";
  if (titleLower.includes("canada")) return "canada_visa";
  if (titleLower.includes("australia")) return "australia_gs";
  if (titleLower.includes("schengen")) return "schengen_c";

  return (input.categorySlug || "visa").trim().toLowerCase().replace(/-/g, "_");
}

export function trackInterviewStarted(args: {
  visaTrack: string;
  interviewLanguage: string;
  sessionTier: "free_diagnostic" | "paid_credit";
}): void {
  pushDataLayerEvent("interview_started", {
    visa_track: (args.visaTrack || "visa").trim().toLowerCase(),
    interview_language: (args.interviewLanguage || "en").trim(),
    session_tier: args.sessionTier,
  });
}

export function trackInterviewCompleted(args: {
  visaTrack: string;
  interviewLanguage: string;
  sessionTier: "free_diagnostic" | "paid_credit";
  durationSeconds: number;
  readinessScore: number | null | undefined;
}): void {
  const numericScore =
    typeof args.readinessScore === "number" && Number.isFinite(args.readinessScore)
      ? args.readinessScore
      : 0;
  const readinessScoreBucket =
    numericScore >= 80 ? "80_100" : numericScore >= 60 ? "60_79" : "below_60";

  pushDataLayerEvent("interview_completed", {
    visa_track: (args.visaTrack || "visa").trim().toLowerCase(),
    interview_language: (args.interviewLanguage || "en").trim(),
    session_tier: args.sessionTier,
    duration_seconds: Math.max(0, Math.round(args.durationSeconds || 0)),
    readiness_score_bucket: readinessScoreBucket,
  });
}

export function trackCouponApplied(
  couponCode: string,
  surface: "public_pricing" | "dashboard_billing",
): void {
  const normalizedCode = (couponCode || "").trim().toUpperCase();
  if (!normalizedCode) return;
  pushDataLayerEvent("coupon_applied", {
    coupon_code: normalizedCode,
    surface,
  });
}

export function trackAffiliateSignupCompleted(primaryPlatform: string): void {
  pushDataLayerEvent("affiliate_signup_completed", {
    primary_platform: (primaryPlatform || "other").trim(),
  });
}

export function trackPromoApplied(
  code: string,
  discountType: string,
  discountValue: number,
): void {
  pushDataLayerEvent("select_promotion", {
    promotion_id: code,
    promotion_name: code,
    discount_type: discountType,
    discount_value: discountValue,
  });
}

export function trackBeginCheckout(args: {
  slug: string;
  name: string;
  priceCents: number;
  finalCents: number;
  currency?: string;
  credits: number;
  billingInterval: string;
  promoCode?: string | null;
}): void {
  const currency = (args.currency || "USD").toUpperCase();
  const value = Number((args.finalCents / 100).toFixed(2));
  pushDataLayerEvent("begin_checkout", {
    currency,
    value,
    coupon: args.promoCode || undefined,
    billing_interval: args.billingInterval,
    credits_included: args.credits,
    items: [
      {
        item_id: args.slug,
        item_name: args.name,
        price: value,
        quantity: 1,
      },
    ],
  });
}

export function trackPurchase(args: {
  transactionId: string;
  slug: string;
  name: string;
  amountCents: number;
  currency?: string;
  promoCode?: string | null;
}): void {
  if (typeof window === "undefined" || !args.transactionId) return;
  const dedupeKey = `vp_purchase_tracked_${args.transactionId}`;
  try {
    if (window.localStorage.getItem(dedupeKey) === "1") {
      return;
    }
    window.localStorage.setItem(dedupeKey, "1");
  } catch {
    // continue even if storage is blocked
  }

  const currency = (args.currency || "USD").toUpperCase();
  const value = Number((args.amountCents / 100).toFixed(2));
  pushDataLayerEvent("purchase", {
    transaction_id: args.transactionId,
    currency,
    value,
    coupon: args.promoCode || undefined,
    items: [
      {
        item_id: args.slug,
        item_name: args.name,
        price: value,
        quantity: 1,
      },
    ],
  });
}

export function trackContactLead(category: string, referenceId: string): void {
  pushDataLayerEvent("generate_lead", {
    lead_category: category,
    reference_id: referenceId,
  });
}
