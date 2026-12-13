"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Check, Loader2, RefreshCw, Sparkles } from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { type SupportedCurrency, useCurrency } from "@/lib/currency-context";
import { normalizeVisaCatalogPlans } from "@/lib/plans";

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
  if (priceCents <= 0) return "/ account";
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
  const [visaPlans, setVisaPlans] = useState<CatalogPlan[]>(() =>
    normalizeVisaCatalogPlans(initialPlans)
  );
  const [loading, setLoading] = useState(initialPlans.length === 0);
  const [error, setError] = useState<string | null>(null);

  const fetchPlans = useCallback(async (): Promise<CatalogPlan[]> => {
    const visaRes = await apiFetch<{ data: CatalogPlan[] }>(
      "/plans?app_scope=visa_interview"
    );
    return normalizeVisaCatalogPlans(visaRes.data || []);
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
  const hasProSlug = subscriptions.some((s) => s.slug === "starter-monthly");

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
    <div className={compactHeader ? "space-y-6" : "mt-6 space-y-14"}>
      <section>
        {/* Top Currency Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
            <span className="text-xs font-semibold text-[#64748B]">Choose Currency:</span>
            <div
              className="flex w-full rounded-full border border-[#DBEAFE] bg-white p-1 shadow-2xs sm:inline-flex sm:w-auto"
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
                    className={`inline-flex min-h-[36px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 text-xs font-bold transition sm:min-h-[34px] sm:flex-initial sm:px-3 ${
                      active
                        ? "bg-[#2563EB] text-white shadow-2xs"
                        : "text-[#0F172A] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <CountryFlag country={pill.flag} circular className="h-4 w-4 shrink-0" />
                    <span className="whitespace-nowrap">{pill.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {!compactHeader && (
            user ? (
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
            )
          )}
        </div>

        {isEstimatedCurrency && (
          <p className="mb-5 rounded-xl border border-[#DBEAFE] bg-[#EFF6FF]/70 px-4 py-2 text-xs text-[#1E3A8A]">
            <strong>Currency Disclosure:</strong> {currency} amounts are approximate display
            estimates using reference rates. Checkout and renewals are billed in USD.
          </p>
        )}

        {subscriptions.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
            No active VisaPrep subscriptions are currently published.
          </div>
        ) : (
          <div
            className={`mt-5 grid items-stretch gap-4 lg:gap-5 ${
              compactHeader ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-3"
            }`}
          >
            {subscriptions.map((plan) => {
              const isHighlighted = hasProSlug ? plan.slug === "starter-monthly" : plan.is_featured;
              return (
                <div
                  key={plan.slug}
                  className={`relative flex h-full min-w-0 flex-col rounded-[22px] border p-5 transition xl:p-6 ${
                    isHighlighted
                      ? "mt-2 border-[#2563EB] bg-gradient-to-b from-white via-[#F8FBFF] to-[#EFF6FF] pt-8 shadow-[0_24px_56px_-14px_rgba(37,99,235,0.34)] ring-2 ring-[#2563EB] md:mt-0 xl:-translate-y-1.5"
                      : "border-[#BFDBFE]/80 bg-white shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] hover:border-[#2563EB]/60 hover:shadow-[0_18px_40px_-14px_rgba(37,99,235,0.18)]"
                  }`}
                >
                  {isHighlighted && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-4 py-1 text-[11px] font-bold text-white shadow-md">
                        <Sparkles className="h-3 w-3" />
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="text-lg font-extrabold text-[#0F172A]">{plan.name}</h3>
                    {isHighlighted && (
                      <span className="shrink-0 rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#1D4ED8]">
                        Best Value
                      </span>
                    )}
                  </div>
                  {plan.description && (
                    <p className="mt-1 min-h-[38px] text-xs leading-5 text-[#64748B]">
                      {plan.description}
                    </p>
                  )}

                  <div className="mt-4 flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    <span className="max-w-full break-words text-[clamp(1.4rem,2vw,1.95rem)] leading-tight font-extrabold tracking-tight text-[#0F172A]">
                      {plan.price_cents <= 0
                        ? formatDisplayPrice(0)
                        : formatDisplayPrice(plan.price_cents)}
                    </span>
                    <span className="whitespace-nowrap text-xs font-semibold text-[#64748B]">
                      {formatCadence(plan.billing_interval, plan.price_cents)}
                    </span>
                  </div>

                  {isEstimatedCurrency && plan.price_cents > 0 && (
                    <div className="mt-0.5 text-[11px] font-medium text-[#64748B]">
                      Billed: {formatUsdExact(plan.price_cents, plan.currency)}{" "}
                      {plan.currency.toUpperCase()}
                    </div>
                  )}

                  <div className="mt-2.5 inline-flex max-w-full flex-wrap items-center rounded-2xl bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                    {plan.price_cents <= 0 || plan.monthly_credits <= 0
                      ? "Free account • Paid interview plans"
                      : `${plan.monthly_credits} credits • ${plan.max_session_minutes} min/session`}
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#E2E8F0] pt-4 text-xs leading-5 text-slate-700 sm:text-[13px]">
                    {(plan.features || []).map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#F0FDFA] text-[#0D9488]">
                          <Check className="h-3 w-3 stroke-[2.75]" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={
                      plan.price_cents <= 0
                        ? user
                          ? "/dashboard"
                          : "/register"
                        : user
                        ? `/dashboard/billing?plan=${encodeURIComponent(plan.slug)}`
                        : `/register?next=${encodeURIComponent(`/dashboard/billing?plan=${plan.slug}`)}`
                    }
                    className={`mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-4 py-2.5 text-center text-xs font-bold transition sm:text-sm ${
                      isHighlighted
                        ? "bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.48)] hover:from-[#1D4ED8] hover:to-[#1E40AF]"
                        : "border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#2563EB] hover:bg-[#F8FBFF] hover:text-[#1D4ED8]"
                    }`}
                  >
                    {plan.price_cents <= 0
                      ? user
                        ? "My Account"
                        : "Create Free Account"
                      : `Get ${plan.name} →`}
                  </Link>
                </div>
              );
            })}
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
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {packs.map((p) => (
              <div
                key={p.slug}
                className="flex min-w-0 flex-col justify-between rounded-[20px] border border-[#E2E8F0] bg-white p-5 shadow-2xs sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-bold text-[#0F172A]">{p.name}</h4>
                    <span className="break-words text-lg font-extrabold text-[#2563EB]">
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
