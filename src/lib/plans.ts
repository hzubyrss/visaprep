import type { CatalogPlan } from "@/components/DynamicPricingCatalog";
import { API_BASE_URL } from "@/lib/api";

export const SAVED_COUPON_STORAGE_KEY = "vp_saved_coupon";

export const SUPPORTED_11_LANGUAGES_LIST =
  "English, Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, French, German, Portuguese, and Mandarin Chinese";

export const FREE_ACCOUNT_FEATURES = [
  "Includes 1 Free 3-Minute Diagnostic Voice Round (0 paid credits required)",
  "Saved reusable visa preparation profile via Google or Email OTP",
  "Browse US, UK, Canada, Schengen & Australia interview guides",
  "Watch recorded AI interview walkthroughs & interactive /demo preview",
];

export const FALLBACK_VISA_PLANS: CatalogPlan[] = [
  {
    id: 1,
    slug: "free",
    name: "Free Account",
    description:
      "Start with 1 Free 3-Minute Diagnostic Voice Round, save your visa profile, and explore destination guides.",
    tier: "free",
    billing_interval: "monthly",
    price_cents: 0,
    currency: "USD",
    monthly_credits: 0,
    max_session_minutes: 3,
    features: FREE_ACCOUNT_FEATURES,
    is_featured: false,
  },
  {
    id: 2,
    slug: "credit-pack-2",
    name: "1-Interview Trial Pack",
    description:
      "1 full simulated visa interview + 4-pillar rubric report & answer rewrites. One-time payment, never auto-renews.",
    tier: "pack",
    billing_interval: "one_time",
    price_cents: 500,
    currency: "USD",
    monthly_credits: 2,
    max_session_minutes: 10,
    features: [
      "+2 interview credits (1 full simulated visa interview)",
      "Up to 10 minutes per live voice session",
      "Full 4-pillar readiness rubric & answer-by-answer rewrite tips",
      "One-time payment — credits never expire & never auto-renew",
    ],
    is_featured: false,
  },
  {
    id: 3,
    slug: "credit-pack-10",
    name: "10-Credit Pack",
    description:
      "~5 full visa interviews for intensive exam-week practice. One-time payment, never auto-renews.",
    tier: "pack",
    billing_interval: "one_time",
    price_cents: 1500,
    currency: "USD",
    monthly_credits: 10,
    max_session_minutes: 15,
    features: [
      "+10 interview credits (~5 full simulated visa interviews)",
      "Up to 15 minutes per live voice session + tough probing follow-ups",
      "All 11 live practice languages & mid-call language switching",
      "One-time payment — credits never expire & never auto-renew",
    ],
    is_featured: true,
  },
  {
    id: 4,
    slug: "credit-pack-30",
    name: "30-Credit Pack",
    description:
      "~15 full visa interviews for intensive re-applicant prep or family members preparing together. Never auto-renews.",
    tier: "pack",
    billing_interval: "one_time",
    price_cents: 3900,
    currency: "USD",
    monthly_credits: 30,
    max_session_minutes: 15,
    features: [
      "+30 interview credits (~15 full simulated visa interviews)",
      "Up to 15 minutes per live voice session across all visa & career tracks",
      "Ideal for 214(b) refusal recovery or family visitor preparation",
      "One-time payment — credits never expire & never auto-renew",
    ],
    is_featured: false,
  },
  {
    id: 5,
    slug: "starter-monthly",
    name: "Starter",
    description:
      "16 monthly interview credits for ongoing visa, university admissions, and job interview practice. Cancel anytime.",
    tier: "starter",
    billing_interval: "monthly",
    price_cents: 1900,
    currency: "USD",
    monthly_credits: 16,
    max_session_minutes: 15,
    features: [
      "16 interview credits every month (up to 15 min/session)",
      "All US, UK, Canada, Australia & Schengen visa simulators",
      "Full 4-pillar evidence reports & weak-question drills",
      "All 11 live practice languages • Cancel anytime in 1 click",
    ],
    is_featured: false,
  },
  {
    id: 6,
    slug: "pro-monthly",
    name: "Pro",
    description:
      "50 monthly credits with extended 30-minute deep-probing sessions, custom scenario studio, and priority rubric insights.",
    tier: "pro",
    billing_interval: "monthly",
    price_cents: 4900,
    currency: "USD",
    monthly_credits: 50,
    max_session_minutes: 30,
    features: [
      "50 interview credits every month (up to 30 min/session)",
      "Extended consular probing mode & Custom Scenario Studio",
      "Visa, Academic Panel & STAR Career tracks included",
      "All 11 live practice languages • Cancel anytime in 1 click",
    ],
    is_featured: false,
  },
  {
    id: 7,
    slug: "business-teams",
    name: "Business & Institutions",
    description:
      "Bulk 250 monthly credits for study-abroad consultancies, visa agencies, and university advising cohorts.",
    tier: "business",
    billing_interval: "monthly",
    price_cents: 19900,
    currency: "USD",
    monthly_credits: 250,
    max_session_minutes: 30,
    features: [
      "+250 interview credits every month (up to 30 min/session)",
      "Built for study-abroad consultants & university cohorts",
      "All global visa, academic & career tracks unlocked",
      "Priority institutional onboarding & billing support",
    ],
    is_featured: false,
  },
];

export interface AppliedPromoPreview {
  code: string;
  discount_type: "percentage" | "fixed_cents";
  discount_value: number;
  min_amount_cents: number;
  applicable_plan_slugs: string[];
  description?: string | null;
}

export const KNOWN_LAUNCH_COUPONS: Record<string, AppliedPromoPreview> = {
  VISAPAK10: {
    code: "VISAPAK10",
    discount_type: "percentage",
    discount_value: 10,
    min_amount_cents: 500,
    applicable_plan_slugs: [],
    description: "10% Pakistan Launch Discount",
  },
  VISAIN10: {
    code: "VISAIN10",
    discount_type: "percentage",
    discount_value: 10,
    min_amount_cents: 500,
    applicable_plan_slugs: [],
    description: "10% India Launch Discount",
  },
  DIASPORA15: {
    code: "DIASPORA15",
    discount_type: "percentage",
    discount_value: 15,
    min_amount_cents: 1500,
    applicable_plan_slugs: [],
    description: "15% Overseas Family & Diaspora Offer",
  },
  CONFIDENT15: {
    code: "CONFIDENT15",
    discount_type: "percentage",
    discount_value: 15,
    min_amount_cents: 1000,
    applicable_plan_slugs: [],
    description: "15% Welcome Offer",
  },
};

export function computeCatalogPlanDiscountCents(
  plan: CatalogPlan,
  promo: AppliedPromoPreview | null,
): number {
  if (!promo || plan.price_cents <= 0) return 0;
  if (
    promo.applicable_plan_slugs?.length > 0 &&
    !promo.applicable_plan_slugs.includes(plan.slug)
  ) {
    return 0;
  }
  if (promo.min_amount_cents > 0 && plan.price_cents < promo.min_amount_cents) {
    return 0;
  }
  if (promo.discount_type === "fixed_cents") {
    return Math.min(plan.price_cents, Math.max(0, promo.discount_value));
  }
  const pct = Math.min(100, Math.max(0, promo.discount_value));
  return Math.min(plan.price_cents, Math.round(plan.price_cents * (pct / 100)));
}

export function resolvePlanSlugAlias(rawSlug: string | null | undefined): string {
  const cleaned = (rawSlug || "").trim().toLowerCase();
  if (cleaned === "pack-2") return "credit-pack-2";
  if (cleaned === "pack-10") return "credit-pack-10";
  if (cleaned === "pack-30") return "credit-pack-30";
  return cleaned;
}

export function readSavedCouponCode(): string {
  if (typeof window === "undefined") return "";
  try {
    return (window.localStorage.getItem(SAVED_COUPON_STORAGE_KEY) || "")
      .trim()
      .toUpperCase();
  } catch {
    return "";
  }
}

export function writeSavedCouponCode(code: string | null): void {
  if (typeof window === "undefined") return;
  try {
    const cleaned = (code || "").trim().toUpperCase();
    if (!cleaned) {
      window.localStorage.removeItem(SAVED_COUPON_STORAGE_KEY);
    } else {
      window.localStorage.setItem(SAVED_COUPON_STORAGE_KEY, cleaned);
    }
  } catch {
    // Ignore storage restrictions
  }
}

const CANONICAL_PLAN_META: Record<
  string,
  {
    name: string;
    price_cents: number;
    monthly_credits: number;
    max_session_minutes: number;
    billing_interval: string;
  }
> = {
  "credit-pack-2": {
    name: "1-Interview Trial Pack",
    price_cents: 500,
    monthly_credits: 2,
    max_session_minutes: 10,
    billing_interval: "one_time",
  },
  "credit-pack-10": {
    name: "10-Credit Pack",
    price_cents: 1500,
    monthly_credits: 10,
    max_session_minutes: 15,
    billing_interval: "one_time",
  },
  "credit-pack-30": {
    name: "30-Credit Pack",
    price_cents: 3900,
    monthly_credits: 30,
    max_session_minutes: 15,
    billing_interval: "one_time",
  },
  "starter-monthly": {
    name: "Starter",
    price_cents: 1900,
    monthly_credits: 16,
    max_session_minutes: 15,
    billing_interval: "monthly",
  },
  "pro-monthly": {
    name: "Pro",
    price_cents: 4900,
    monthly_credits: 50,
    max_session_minutes: 30,
    billing_interval: "monthly",
  },
  "business-teams": {
    name: "Business & Institutions",
    price_cents: 19900,
    monthly_credits: 250,
    max_session_minutes: 30,
    billing_interval: "monthly",
  },
};

export function normalizeVisaCatalogPlans(plans: CatalogPlan[]): CatalogPlan[] {
  const source = plans.length > 0 ? plans : FALLBACK_VISA_PLANS;
  return source.map((plan) => {
    const normalizedSlug = resolvePlanSlugAlias(plan.slug) || plan.slug;
    if (plan.price_cents <= 0 || normalizedSlug === "free" || plan.tier === "free") {
      return {
        ...plan,
        slug: "free",
        name: "Free Account",
        description:
          "Start with 1 Free 3-Minute Diagnostic Voice Round, save your visa preparation profile, and explore destination guides.",
        monthly_credits: 0,
        max_session_minutes: 3,
        features: FREE_ACCOUNT_FEATURES,
      };
    }

    const canonical = CANONICAL_PLAN_META[normalizedSlug];
    if (canonical) {
      const fallbackMatch = FALLBACK_VISA_PLANS.find((f) => f.slug === normalizedSlug);
      return {
        ...plan,
        slug: normalizedSlug,
        name: canonical.name,
        billing_interval: canonical.billing_interval,
        price_cents: plan.price_cents > 0 ? plan.price_cents : canonical.price_cents,
        monthly_credits:
          plan.monthly_credits > 0 ? plan.monthly_credits : canonical.monthly_credits,
        max_session_minutes:
          plan.max_session_minutes > 0
            ? plan.max_session_minutes
            : canonical.max_session_minutes,
        description: plan.description || fallbackMatch?.description || null,
        features:
          Array.isArray(plan.features) && plan.features.length > 0
            ? plan.features.map((feat) =>
                feat
                  .replace(/19\.99/g, "19")
                  .replace(/49\.99/g, "49")
                  .replace(/\bPremium\b/g, "Pro"),
              )
            : fallbackMatch?.features || [],
      };
    }

    return plan;
  });
}

export async function getLiveVisaPlans(): Promise<CatalogPlan[]> {
  try {
    const base = API_BASE_URL.replace(/\/+$/, "");
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${base}/api/v1/plans?app_scope=visa_interview`, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    clearTimeout(timeoutId);
    if (!res.ok) return FALLBACK_VISA_PLANS;
    const json = (await res.json()) as { data?: CatalogPlan[] };
    if (Array.isArray(json.data) && json.data.length > 0) {
      return normalizeVisaCatalogPlans(json.data);
    }
    return FALLBACK_VISA_PLANS;
  } catch {
    return FALLBACK_VISA_PLANS;
  }
}
