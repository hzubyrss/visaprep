import { getStoredUtmAttribution } from "@/lib/utm";

export const GTM_CONTAINER_ID =
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-K8PVG4CV";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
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
    window.dataLayer.push({
      event,
      ...(utm
        ? {
            utm_source: utm.utm_source,
            utm_medium: utm.utm_medium,
            utm_campaign: utm.utm_campaign,
            utm_term: utm.utm_term,
          }
        : {}),
      ...params,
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
  mode: "login" | "register",
  hasReferral: boolean,
): void {
  pushDataLayerEvent(mode === "register" ? "sign_up" : "login", {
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

export function trackContactLead(category: string, referenceId: string): void {
  pushDataLayerEvent("generate_lead", {
    lead_category: category,
    reference_id: referenceId,
  });
}
