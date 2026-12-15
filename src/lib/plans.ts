import type { CatalogPlan } from "@/components/DynamicPricingCatalog";
import { API_BASE_URL } from "@/lib/api";

export const FREE_ACCOUNT_FEATURES = [
  "Free Email OTP account & saved visa preparation profile",
  "Browse US, UK, Canada, Schengen & Australia interview guides",
  "Watch recorded AI interview walkthroughs & interactive demo",
  "Activate Pro, Premium, or Credit Packs anytime for live AI sessions",
];

export function normalizeVisaCatalogPlans(plans: CatalogPlan[]): CatalogPlan[] {
  return plans.map((plan) => {
    if (plan.price_cents <= 0 || plan.slug === "free" || plan.tier === "free") {
      return {
        ...plan,
        name: "Free Account",
        description:
          "Create your free account, save your visa preparation profile, and explore question guides before purchasing live sessions.",
        monthly_credits: 0,
        max_session_minutes: 0,
        features: FREE_ACCOUNT_FEATURES,
      };
    }
    return plan;
  });
}

export async function getLiveVisaPlans(): Promise<CatalogPlan[]> {
  try {
    const base = API_BASE_URL.replace(/\/+$/, "");
    const res = await fetch(`${base}/api/v1/plans?app_scope=visa_interview`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { data?: CatalogPlan[] };
    return Array.isArray(json.data) ? normalizeVisaCatalogPlans(json.data) : [];
  } catch {
    return [];
  }
}
