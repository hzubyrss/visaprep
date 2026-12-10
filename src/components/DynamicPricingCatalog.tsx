"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Check, Globe, Loader2, RefreshCw } from "lucide-react";
import { apiFetch } from "@/lib/api";

export interface CatalogPlan {
  id: number;
  slug: string;
  name: string;
  description?: string | null;
  product_slug?: string | null;
  tier: string;
  billing_interval: string;
  price_cents: number;
  currency: string;
  monthly_credits: number;
  max_session_minutes: number;
  speaking_minutes_allowance?: number;
  daily_minutes_limit?: number;
  translation_minutes_allowance?: number;
  translation_daily_minutes_limit?: number;
  is_combined_bundle?: boolean;
  unlocked_products?: string[];
  features: string[];
  is_featured: boolean;
}

function formatPrice(cents: number, currency = "USD"): string {
  if (!cents || cents <= 0) return "Free";
  const amount = cents / 100;
  const formatted = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  const symbol = currency.toUpperCase() === "USD" ? "$" : `${currency.toUpperCase()} `;
  return `${symbol}${formatted}`;
}

function formatCadence(interval: string, priceCents: number): string {
  if (priceCents <= 0) return "starter";
  if (interval === "yearly") return "/ year";
  if (interval === "monthly") return "/ month";
  if (interval === "one_time") return "one-time";
  return "";
}

export function DynamicPricingCatalog() {
  const [visaPlans, setVisaPlans] = useState<CatalogPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPlans = useCallback(async (): Promise<CatalogPlan[]> => {
    const visaRes = await apiFetch<{ data: CatalogPlan[] }>(
      "/plans?app_scope=visa_interview"
    );
    return visaRes.data || [];
  }, []);

  const loadPlans = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setVisaPlans(await fetchPlans());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load live VisaPrep pricing right now."
      );
    } finally {
      setLoading(false);
    }
  }, [fetchPlans]);

  useEffect(() => {
    let active = true;
    fetchPlans()
      .then((plans) => {
        if (active) setVisaPlans(plans);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load live VisaPrep pricing right now."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchPlans]);

  const subscriptions = visaPlans.filter(
    (p) => p.billing_interval !== "one_time" && p.slug !== "business-teams"
  );
  const packs = visaPlans.filter(
    (p) => p.billing_interval === "one_time" || p.slug === "business-teams"
  );

  if (loading) {
    return (
      <div className="mt-16 flex flex-col items-center justify-center gap-3 py-16 text-sm text-slate-500">
        <Loader2 className="h-6 w-6 animate-spin text-[#1E3A8A]" />
        Loading VisaPrep interview plans...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto mt-14 max-w-lg rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-sm font-medium text-red-700">{error}</p>
        <button
          type="button"
          onClick={loadPlans}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="mt-12 space-y-14">
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A8A]/10 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
              <Globe className="h-3.5 w-3.5" />
              Monthly &amp; Starter Interview Subscriptions
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              VisaPrep Plans &amp; Interview Credits
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Live pricing synced directly with our backend catalog for Web &amp; Android Mobile.
            </p>
          </div>
          <Link
            href="/dashboard/billing"
            className="text-xs font-semibold text-[#0F766E] hover:underline"
          >
            Manage billing in Dashboard &rarr;
          </Link>
        </div>

        {subscriptions.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
            No active VisaPrep subscriptions are currently published.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {subscriptions.map((plan) => (
              <div
                key={plan.slug}
                className={`flex flex-col rounded-3xl border bg-white p-8 ${
                  plan.is_featured
                    ? "border-[#1E3A8A] shadow-md shadow-[#1E3A8A]/10 ring-1 ring-[#1E3A8A]"
                    : "border-[#E2E8F0]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#0F172A]">{plan.name}</h3>
                  {plan.is_featured && (
                    <span className="rounded-full bg-[#0F766E]/10 px-3 py-1 text-xs font-semibold text-[#0F766E]">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-[#0F172A]">
                    {formatPrice(plan.price_cents, plan.currency)}
                  </span>
                  <span className="text-sm text-slate-500">
                    {formatCadence(plan.billing_interval, plan.price_cents)}
                  </span>
                </div>

                <div className="mt-1 text-xs font-semibold text-[#1E3A8A]">
                  {plan.monthly_credits} credits &bull; up to {plan.max_session_minutes} min/session
                </div>

                {plan.description && (
                  <p className="mt-3 text-sm text-slate-600">{plan.description}</p>
                )}

                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-700">
                  {(plan.features || []).map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={
                    plan.price_cents <= 0
                      ? "/register"
                      : `/dashboard/billing?plan=${encodeURIComponent(plan.slug)}`
                  }
                  className={`mt-8 block rounded-xl px-4 py-3 text-center text-sm font-semibold transition ${
                    plan.is_featured
                      ? "bg-[#1E3A8A] text-white hover:bg-[#172E6E]"
                      : "bg-[#0F172A] text-white hover:bg-[#1E3A8A]"
                  }`}
                >
                  {plan.price_cents <= 0 ? "Start Free" : `Choose ${plan.name}`}
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {packs.length > 0 && (
        <section>
          <h3 className="text-xl font-bold text-[#0F172A]">
            One-Time Credit Packs &amp; Institutional Plans
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Top up credits anytime with zero recurring commitment, or equip a consultancy/university team.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {packs.map((p) => (
              <div
                key={p.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-bold text-[#0F172A]">{p.name}</h4>
                    <span className="text-lg font-bold text-[#1E3A8A]">
                      {formatPrice(p.price_cents, p.currency)}
                      {p.billing_interval === "monthly" ? "/mo" : ""}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-[#0F766E]">
                    +{p.monthly_credits} credits &bull; up to {p.max_session_minutes} min/session
                  </p>
                  {p.description && (
                    <p className="mt-2 text-sm text-slate-600">{p.description}</p>
                  )}
                </div>
                <Link
                  href={`/dashboard/billing?plan=${encodeURIComponent(p.slug)}`}
                  className="mt-5 block rounded-xl border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Select {p.billing_interval === "one_time" ? "Credit Pack" : "Plan"}
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
