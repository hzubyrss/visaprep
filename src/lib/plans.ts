import type { CatalogPlan } from "@/components/DynamicPricingCatalog";
import { API_BASE_URL } from "@/lib/api";

export async function getLiveVisaPlans(): Promise<CatalogPlan[]> {
  try {
    const base = API_BASE_URL.replace(/\/+$/, "");
    const res = await fetch(`${base}/api/v1/plans?app_scope=visa_interview`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { data?: CatalogPlan[] };
    return Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}
