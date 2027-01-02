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
    description: "Try a free 3-minute AI mock interview.",
    tier: "free",
    billing_interval: "free",
    price_cents: 0,
    currency: "USD",
    monthly_credits: 0,
    credits_per_interview: 2,
    included_interviews: 0,
    max_session_minutes: 3,
    features: FREE_ACCOUNT_FEATURES,
    is_featured: false,
  },
  {
    id: 2,
    slug: "basic-monthly",
    name: "Basic",
    description: "For your first interview",
    tier: "basic",
    billing_interval: "monthly",
    price_cents: 500,
    currency: "USD",
    monthly_credits: 2,
    credits_per_interview: 2,
    included_interviews: 1,
    max_session_minutes: 15,
    features: [
      "1 AI mock interview per month",
      "Personalized interview feedback",
      "All supported visa categories",
      "Interview improvement tips",
    ],
    is_featured: false,
  },
  {
    id: 3,
    slug: "standard-monthly",
    name: "Standard",
    description: "Complete visa preparation",
    tier: "standard",
    billing_interval: "monthly",
    price_cents: 1500,
    currency: "USD",
    monthly_credits: 10,
    credits_per_interview: 2,
    included_interviews: 5,
    max_session_minutes: 15,
    features: [
      "5 AI mock interviews per month",
      "Detailed feedback and personalized suggestions",
      "All supported visa categories",
      "Performance tracking",
    ],
    is_featured: true,
  },
  {
    id: 4,
    slug: "premium-monthly",
    name: "Premium",
    description: "Advanced preparation",
    tier: "premium",
    billing_interval: "monthly",
    price_cents: 2500,
    currency: "USD",
    monthly_credits: 20,
    credits_per_interview: 2,
    included_interviews: 10,
    max_session_minutes: 15,
    features: [
      "10 AI mock interviews per month",
      "Advanced follow-up questions",
      "Detailed performance reports",
      "Progress tracking and insights",
      "All supported visa categories",
    ],
    is_featured: false,
  },
  {
    id: 5,
    slug: "business-teams",
    name: "Business & Institutions",
    description:
      "High-volume shared package for consultancies, universities, and teams.",
    tier: "business",
    billing_interval: "monthly",
    price_cents: 19900,
    currency: "USD",
    monthly_credits: 250,
    credits_per_interview: 2,
    included_interviews: 125,
    max_session_minutes: 30,
    features: [
      "Built for universities, career centers & visa preparation consultants",
      "125 mock interviews per month (up to 30 min/interview)",
      "Admin analytics, cost tracking & audited privacy controls",
      "Dedicated onboarding & custom SLA",
    ],
    is_featured: false,
  },
];

export function resolveIncludedInterviews(plan: CatalogPlan): number {
  if (
    typeof plan.included_interviews === "number" &&
    plan.included_interviews > 0
  ) {
    return plan.included_interviews;
  }
  const perInterview =
    typeof plan.credits_per_interview === "number" &&
    plan.credits_per_interview > 0
      ? plan.credits_per_interview
      : 2;
  return Math.max(0, Math.floor((plan.monthly_credits || 0) / perInterview));
}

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
    min_amount_cents: 1500,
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
  if (cleaned === "basic") return "basic-monthly";
  if (cleaned === "standard") return "standard-monthly";
  if (cleaned === "premium") return "premium-monthly";
  if (cleaned === "business") return "business-teams";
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

export function normalizeVisaCatalogPlans(plans: CatalogPlan[]): CatalogPlan[] {
  const source = plans.length > 0 ? plans : FALLBACK_VISA_PLANS;
  return source.map((plan) => {
    const normalizedSlug = resolvePlanSlugAlias(plan.slug) || plan.slug;
    if (plan.price_cents <= 0 || normalizedSlug === "free" || plan.tier === "free") {
      return {
        ...plan,
        slug: "free",
        name: plan.name || "Free Account",
        description:
          plan.description ||
          "Start with 1 Free 3-Minute Diagnostic Voice Round, save your visa preparation profile, and explore destination guides.",
        monthly_credits: 0,
        included_interviews: 0,
        max_session_minutes: plan.max_session_minutes > 0 ? plan.max_session_minutes : 3,
        features:
          Array.isArray(plan.features) && plan.features.length > 0
            ? plan.features
            : FREE_ACCOUNT_FEATURES,
      };
    }

    return {
      ...plan,
      slug: normalizedSlug,
      included_interviews: resolveIncludedInterviews(plan),
    };
  });
}

export async function getLiveVisaPlans(): Promise<CatalogPlan[]> {
  try {
    const base = (process.env.LARAVEL_API_URL || API_BASE_URL).replace(/\/+$/, "");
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
