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

export function trackOtpRequested(mode: "login" | "register"): void {
  pushDataLayerEvent("otp_code_requested", {
    auth_mode: mode,
    method: "email_otp",
  });
}

export function trackAuthCompleted(
  isNewSignup: boolean,
  hasReferral: boolean,
): void {
  pushDataLayerEvent(isNewSignup ? "sign_up" : "login", {
    method: "email_otp",
    has_referral_code: hasReferral,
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
