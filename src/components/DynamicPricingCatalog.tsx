"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Check, Loader2, RefreshCw } from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { type SupportedCurrency, useCurrency } from "@/lib/currency-context";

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

const CURRENCY_PILLS: { code: SupportedCurrency; label: string; flag: "us" | "pk" | "in" }[] = [
  { code: "USD", label: "USD ($)", flag: "us" },
  { code: "PKR", label: "PKR (₨)", flag: "pk" },
  { code: "INR", label: "INR (₹)", flag: "in" },
];

function formatUsdExact(cents: number, currency = "USD"): string {
  if (!cents || cents <= 0) return "$0";
  const amount = cents / 100;
  const formatted = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  const symbol = currency.toUpperCase() === "USD" ? "$" : `${currency.toUpperCase()} `;
  return `${symbol}${formatted}`;
}

function formatCadence(interval: string, priceCents: number): string {
  if (priceCents <= 0) return "/ starter";
  if (interval === "yearly") return "/ year";
  if (interval === "monthly") return "/ month";
  if (interval === "one_time") return "one-time";
  return "";
}

interface DynamicPricingCatalogProps {
  initialPlans?: CatalogPlan[];
  showPacks?: boolean;
  compactHeader?: boolean;
}

export function DynamicPricingCatalog({
  initialPlans = [],
  showPacks = true,
  compactHeader = false,
}: DynamicPricingCatalogProps) {
  const { user } = useAuth();
  const { currency, setCurrency, formatDisplayPrice, isEstimatedCurrency } = useCurrency();
  const [visaPlans, setVisaPlans] = useState<CatalogPlan[]>(initialPlans);
  const [loading, setLoading] = useState(initialPlans.length === 0);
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
      const fresh = await fetchPlans();
      if (fresh.length > 0) setVisaPlans(fresh);
    } catch (err) {
      if (visaPlans.length === 0) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load live VisaPrep pricing right now."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [fetchPlans, visaPlans.length]);

  useEffect(() => {
    let active = true;
    fetchPlans()
      .then((plans) => {
        if (active && plans.length > 0) setVisaPlans(plans);
      })
      .catch((err) => {
        if (active && initialPlans.length === 0) {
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
  }, [fetchPlans, initialPlans.length]);

  const subscriptions = visaPlans.filter(
    (p) => p.billing_interval !== "one_time" && p.slug !== "business-teams"
  );
  const packs = visaPlans.filter(
    (p) => p.billing_interval === "one_time" || p.slug === "business-teams"
  );

  if (loading && visaPlans.length === 0) {
    return (
      <div className="mt-12 flex flex-col items-center justify-center gap-3 py-16 text-sm text-slate-500">
        <Loader2 className="h-6 w-6 animate-spin text-[#2563EB]" />
        Loading VisaPrep interview plans...
      </div>
    );
  }

  if (error && visaPlans.length === 0) {
    return (
      <div className="mx-auto mt-12 max-w-lg rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-sm font-medium text-red-700">{error}</p>
        <button
          type="button"
          onClick={loadPlans}
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-red-600 px-5 py-2 text-xs font-semibold text-white hover:bg-red-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={compactHeader ? "space-y-8" : "mt-6 space-y-14"}>
      <section>
        {/* Top Currency Switcher & Account Sync Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold text-[#64748B]">Choose Currency:</span>
            <div
              className="inline-flex rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-1"
              role="group"
              aria-label="Pricing display currency"
            >
              {CURRENCY_PILLS.map((pill) => {
                const active = currency === pill.code;
                return (
                  <button
                    key={pill.code}
                    type="button"
                    onClick={() => setCurrency(pill.code)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition ${
                      active
                        ? "bg-[#2563EB] text-white shadow-2xs"
                        : "text-[#0F172A] hover:bg-white"
                    }`}
                  >
                    <CountryFlag country={pill.flag} className="h-3 w-4" />
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {user ? (
            <Link
              href="/dashboard/billing"
              className="text-xs font-semibold text-[#0D9488] hover:underline"
            >
              Manage billing in Dashboard &rarr;
            </Link>
          ) : (
            <Link
              href="/login?next=/dashboard/billing"
              className="text-xs font-semibold text-[#0D9488] hover:underline"
            >
              Existing member? Sign in &rarr;
            </Link>
          )}
        </div>

        {isEstimatedCurrency && (
          <p className="mt-3 rounded-xl border border-[#DBEAFE] bg-[#EFF6FF]/60 px-4 py-2.5 text-xs text-[#1E3A8A]">
            <strong>Currency Disclosure:</strong> {currency} amounts are approximate display
            estimates using reference rates. Checkout and renewals are billed in USD.
          </p>
        )}

        {subscriptions.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
            No active VisaPrep subscriptions are currently published.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-3 lg:gap-7">
            {subscriptions.map((plan) => (
              <div
                key={plan.slug}
                className={`flex h-full flex-col rounded-[20px] border bg-white p-7 transition ${
                  plan.is_featured
                    ? "border-[#2563EB] shadow-[0_14px_34px_rgba(37,99,235,0.14)] ring-2 ring-[#2563EB]"
                    : "border-[#E2E8F0] shadow-[0_8px_24px_rgba(15,23,42,0.05)] hover:border-[#2563EB]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-[#0F172A]">{plan.name}</h3>
                  {plan.is_featured && (
                    <span className="rounded-full bg-[#2563EB] px-3 py-1 text-xs font-bold text-white">
                      Popular
                    </span>
                  )}
                </div>

                {plan.description && (
                  <p className="mt-2 min-h-[42px] text-sm leading-6 text-[#64748B]">
                    {plan.description}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-[#0F172A]">
                    {plan.price_cents <= 0
                      ? formatDisplayPrice(0)
                      : formatDisplayPrice(plan.price_cents)}
                  </span>
                  <span className="text-sm font-medium text-[#64748B]">
                    {formatCadence(plan.billing_interval, plan.price_cents)}
                  </span>
                </div>

                {isEstimatedCurrency && plan.price_cents > 0 && (
                  <div className="mt-1 text-xs font-medium text-[#64748B]">
                    Checkout price: {formatUsdExact(plan.price_cents, plan.currency)}{" "}
                    {plan.currency.toUpperCase()} {formatCadence(plan.billing_interval, plan.price_cents)}
                  </div>
                )}

                <div className="mt-2 text-xs font-bold text-[#2563EB]">
                  {plan.monthly_credits} credits &bull; up to {plan.max_session_minutes} min/session
                </div>

                <ul className="mt-6 flex-1 space-y-3 border-t border-[#E2E8F0] pt-5 text-sm leading-6 text-slate-700">
                  {(plan.features || []).map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#0D9488]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={
                    plan.price_cents <= 0
                      ? user
                        ? "/dashboard/start"
                        : "/register"
                      : user
                      ? `/dashboard/billing?plan=${encodeURIComponent(plan.slug)}`
                      : `/register?next=${encodeURIComponent(`/dashboard/billing?plan=${plan.slug}`)}`
                  }
                  className={`mt-7 inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-5 py-3 text-center text-sm font-bold transition ${
                    plan.is_featured
                      ? "bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]"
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

      {showPacks && packs.length > 0 && (
        <section>
          <h3 className="text-xl font-bold text-[#0F172A]">
            One-Time Credit Packs &amp; Institutional Plans
          </h3>
          <p className="mt-1 text-sm text-[#64748B]">
            Top up credits anytime with zero recurring commitment, or equip a consultancy or
            university advising team.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {packs.map((p) => (
              <div
                key={p.slug}
                className="flex flex-col justify-between rounded-[20px] border border-[#E2E8F0] bg-white p-6 shadow-2xs"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-bold text-[#0F172A]">{p.name}</h4>
                    <span className="text-lg font-extrabold text-[#2563EB]">
                      {formatDisplayPrice(p.price_cents)}
                      {p.billing_interval === "monthly" ? "/mo" : ""}
                    </span>
                  </div>
                  {isEstimatedCurrency && (
                    <div className="mt-0.5 text-right text-[11px] text-[#64748B]">
                      ({formatUsdExact(p.price_cents, p.currency)} USD)
                    </div>
                  )}
                  <p className="mt-1.5 text-xs font-semibold text-[#0D9488]">
                    +{p.monthly_credits} credits &bull; up to {p.max_session_minutes} min/session
                  </p>
                  {p.description && (
                    <p className="mt-2 text-sm text-[#64748B]">{p.description}</p>
                  )}
                </div>
                <Link
                  href={
                    user
                      ? `/dashboard/billing?plan=${encodeURIComponent(p.slug)}`
                      : `/register?next=${encodeURIComponent(`/dashboard/billing?plan=${p.slug}`)}`
                  }
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#CBD5E1] px-4 py-2.5 text-center text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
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
