"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Globe,
  Loader2,
  RefreshCw,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";
import { trackCouponApplied } from "@/lib/analytics";
import { ApiError, apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { type SupportedCurrency, useCurrency } from "@/lib/currency-context";
import {
  type AppliedPromoPreview,
  computeCatalogPlanDiscountCents,
  FALLBACK_VISA_PLANS,
  KNOWN_LAUNCH_COUPONS,
  normalizeVisaCatalogPlans,
  readSavedCouponCode,
  writeSavedCouponCode,
} from "@/lib/plans";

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
  credits_per_interview?: number;
  included_interviews?: number;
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
    normalizeVisaCatalogPlans(initialPlans.length > 0 ? initialPlans : FALLBACK_VISA_PLANS),
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [couponInput, setCouponInput] = useState("");
  const [couponBusy, setCouponBusy] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [appliedCoupon, setAppliedCoupon] = useState<AppliedPromoPreview | null>(null);

  const fetchPlans = useCallback(async (): Promise<CatalogPlan[]> => {
    const visaRes = await apiFetch<{ data: CatalogPlan[] }>(
      "/plans?app_scope=visa_interview",
    );
    if (!Array.isArray(visaRes.data) || visaRes.data.length === 0) {
      return FALLBACK_VISA_PLANS;
    }
    return normalizeVisaCatalogPlans(visaRes.data);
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
            : "Unable to load live VisaPrep pricing right now.",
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
      .catch(() => {
        // Deterministic fallback plans remain visible without jarring error flash
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchPlans]);

  const validateAndApplyCoupon = useCallback(
    async (rawCode: string, emitAnalytics = true) => {
      const cleaned = rawCode.trim().toUpperCase();
      if (!cleaned) {
        setCouponError("Please enter a promo or partner code.");
        return;
      }

      setCouponBusy(true);
      setCouponError(null);

      try {
        const res = await apiFetch<{ data: AppliedPromoPreview }>("/billing/preview-discount", {
          method: "POST",
          body: JSON.stringify({ code: cleaned }),
        });
        const resolved = res.data;
        setAppliedCoupon(resolved);
        setCouponInput(resolved.code);
        writeSavedCouponCode(resolved.code);
        if (emitAnalytics) {
          trackCouponApplied(resolved.code, "public_pricing");
        }
      } catch (err) {
        const fallback = KNOWN_LAUNCH_COUPONS[cleaned];
        const isMissingEndpointOrNetwork =
          !(err instanceof ApiError) ||
          err.status === 0 ||
          err.status === 404 ||
          err.status === 405 ||
          err.status >= 500;

        if (fallback && (isMissingEndpointOrNetwork || err instanceof ApiError)) {
          setAppliedCoupon(fallback);
          setCouponInput(fallback.code);
          writeSavedCouponCode(fallback.code);
          if (emitAnalytics) {
            trackCouponApplied(fallback.code, "public_pricing");
          }
        } else {
          setAppliedCoupon(null);
          setCouponError(
            err instanceof ApiError && err.message
              ? err.message
              : "Invalid or expired promo code.",
          );
        }
      } finally {
        setCouponBusy(false);
      }
    },
    [],
  );

  // Read ?coupon= / ?promo= or saved localStorage coupon client-side after mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const urlCoupon = (params.get("coupon") || params.get("promo") || "")
      .trim()
      .toUpperCase();
    if (urlCoupon) {
      queueMicrotask(() => {
        setCouponInput(urlCoupon);
        void validateAndApplyCoupon(urlCoupon, true);
      });
      return;
    }
    const stored = readSavedCouponCode();
    if (stored) {
      queueMicrotask(() => {
        setCouponInput(stored);
        void validateAndApplyCoupon(stored, false);
      });
    }
  }, [validateAndApplyCoupon]);

  const handleCouponSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await validateAndApplyCoupon(couponInput, true);
  };

  const handleClearCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError(null);
    writeSavedCouponCode(null);
  };

  const buildPlanHref = (plan: CatalogPlan): string => {
    if (plan.price_cents <= 0) {
      if (user) return "/dashboard/start?category=visa";
      return appliedCoupon
        ? `/register?coupon=${encodeURIComponent(appliedCoupon.code)}`
        : "/register";
    }
    const couponQuery = appliedCoupon
      ? `&coupon=${encodeURIComponent(appliedCoupon.code)}`
      : "";
    const billingDest = `/dashboard/billing?plan=${encodeURIComponent(plan.slug)}${couponQuery}`;
    if (user) return billingDest;
    return `/register?next=${encodeURIComponent(billingDest)}&plan=${encodeURIComponent(plan.slug)}${couponQuery}`;
  };

  const freePlan = visaPlans.find(
    (p) => p.price_cents <= 0 || p.slug === "free" || p.tier === "free",
  );
  const oneTimePacks = visaPlans
    .filter((p) => p.billing_interval === "one_time" && p.price_cents > 0)
    .sort((a, b) => a.price_cents - b.price_cents);
  const monthlyPlans = visaPlans
    .filter((p) => p.billing_interval !== "one_time" && p.price_cents > 0)
    .sort((a, b) => a.price_cents - b.price_cents);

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

  const renderPlanCard = (plan: CatalogPlan, isMostPopular: boolean, badgeText?: string) => {
    const discountCents = computeCatalogPlanDiscountCents(plan, appliedCoupon);
    const finalCents = Math.max(0, plan.price_cents - discountCents);
    const hasDiscount = discountCents > 0;

    return (
      <div
        key={plan.slug}
        className={`relative flex h-full min-w-0 flex-col rounded-[22px] border p-5 transition xl:p-6 ${
          isMostPopular
            ? "mt-3 border-[#2563EB] bg-gradient-to-b from-white via-[#F8FBFF] to-[#EFF6FF] pt-8 shadow-[0_24px_56px_-14px_rgba(37,99,235,0.34)] ring-2 ring-[#2563EB] md:mt-0 xl:-translate-y-1.5"
            : "border-[#BFDBFE]/80 bg-white shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] hover:border-[#2563EB]/60 hover:shadow-[0_18px_40px_-14px_rgba(37,99,235,0.18)]"
        }`}
      >
        {isMostPopular && (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-3.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wide text-white shadow-md">
              <Sparkles className="h-3 w-3 shrink-0" />
              {badgeText || "MOST POPULAR FOR VISA APPLICANTS"}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <h3 className="text-lg font-extrabold text-[#0F172A]">{plan.name}</h3>
          {plan.billing_interval === "one_time" ? (
            <span className="shrink-0 rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0F766E] ring-1 ring-[#99F6E4]">
              No Auto-Renewal
            </span>
          ) : (
            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600">
              Monthly
            </span>
          )}
        </div>

        {plan.description && (
          <p className="mt-1.5 min-h-[38px] text-xs leading-5 text-[#64748B]">
            {plan.description}
          </p>
        )}

        <div className="mt-4 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="max-w-full break-words text-[clamp(1.45rem,2vw,2rem)] leading-tight font-extrabold tracking-tight text-[#0F172A]">
            {plan.price_cents <= 0 ? formatDisplayPrice(0) : formatDisplayPrice(finalCents)}
          </span>
          {hasDiscount && (
            <span className="text-sm font-semibold text-slate-400 line-through">
              {formatDisplayPrice(plan.price_cents)}
            </span>
          )}
          <span className="whitespace-nowrap text-xs font-semibold text-[#64748B]">
            {formatCadence(plan.billing_interval, plan.price_cents)}
          </span>
        </div>

        {hasDiscount && appliedCoupon && (
          <div className="mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-3 w-3 shrink-0" />
            <span>
              Saved {formatUsdExact(discountCents, plan.currency)} with {appliedCoupon.code}
            </span>
          </div>
        )}

        {isEstimatedCurrency && plan.price_cents > 0 && (
          <div className="mt-0.5 text-[11px] font-medium text-[#64748B]">
            Billed: {formatUsdExact(finalCents, plan.currency)} {plan.currency.toUpperCase()}
            {hasDiscount ? ` (was ${formatUsdExact(plan.price_cents, plan.currency)})` : ""}
          </div>
        )}

        <div className="mt-2.5 inline-flex max-w-full flex-wrap items-center rounded-2xl bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
          {plan.billing_interval === "one_time"
            ? `+${plan.monthly_credits} credits • up to ${plan.max_session_minutes} min/session`
            : `${plan.monthly_credits} credits/month • up to ${plan.max_session_minutes} min/session`}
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
          href={buildPlanHref(plan)}
          rel="nofollow"
          className={`mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-4 py-2.5 text-center text-xs font-bold transition sm:text-sm ${
            isMostPopular
              ? "bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.48)] hover:from-[#1D4ED8] hover:to-[#1E40AF]"
              : "border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#2563EB] hover:bg-[#F8FBFF] hover:text-[#1D4ED8]"
          }`}
        >
          Get {plan.name} &rarr;
        </Link>
      </div>
    );
  };

  return (
    <div className={compactHeader ? "space-y-6" : "mt-4 space-y-12"}>
      {/* Top Currency Switcher + Public Coupon Input */}
      <section>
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
                rel="nofollow"
                className="text-xs font-semibold text-[#0D9488] hover:underline"
              >
                Manage billing in Dashboard &rarr;
              </Link>
            ) : (
              <Link
                href="/login?next=/dashboard/billing"
                rel="nofollow"
                className="text-xs font-semibold text-[#0D9488] hover:underline"
              >
                Existing member? Sign in &rarr;
              </Link>
            )
          )}
        </div>

        {isEstimatedCurrency && (
          <p className="mb-4 rounded-xl border border-[#DBEAFE] bg-[#EFF6FF]/70 px-4 py-2 text-xs text-[#1E3A8A]">
            <strong>Currency Disclosure:</strong> {currency} amounts are approximate display
            estimates using reference rates. Checkout and renewals are billed in USD.
          </p>
        )}

        {/* Public Partner / Promo Code Input & Live Price Preview */}
        {!compactHeader && (
          <div className="mb-7 rounded-2xl border border-[#DCE8F8] bg-white p-4 shadow-2xs sm:px-5">
            <form
              onSubmit={handleCouponSubmit}
              className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
            >
              <label
                htmlFor="public-pricing-coupon"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#0F172A] sm:text-sm"
              >
                <Tag className="h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>Have a partner or promo code?</span>
              </label>

              <div className="flex flex-1 flex-wrap items-center gap-2 sm:max-w-md sm:justify-end">
                <input
                  id="public-pricing-coupon"
                  type="text"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value.toUpperCase());
                    if (couponError) setCouponError(null);
                  }}
                  placeholder="Enter code"
                  maxLength={32}
                  className="h-10 min-w-[140px] flex-1 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A] placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
                />
                <button
                  type="submit"
                  disabled={couponBusy}
                  className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#2563EB] px-4 text-xs font-extrabold text-white shadow-2xs transition hover:bg-[#1D4ED8] disabled:opacity-60"
                >
                  {couponBusy ? "Checking..." : "Apply"}
                </button>
                {appliedCoupon && (
                  <button
                    type="button"
                    onClick={handleClearCoupon}
                    aria-label="Remove promo code"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </form>

            {appliedCoupon && (
              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>
                  Code {appliedCoupon.code} applied &mdash;{" "}
                  {appliedCoupon.discount_type === "percentage"
                    ? `${appliedCoupon.discount_value}% OFF!`
                    : `${formatUsdExact(appliedCoupon.discount_value)} OFF!`}
                </span>
              </div>
            )}

            {couponError && (
              <p role="alert" className="mt-2 text-xs font-semibold text-red-600">
                {couponError}
              </p>
            )}
          </div>
        )}

        {/* Section 1: One-Time Interview Packs FIRST (No Recurring Subscription) */}
        {!compactHeader && (
          <div className="mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDFA] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E] ring-1 ring-[#99F6E4]">
              <Sparkles className="h-3 w-3" />
              Recommended for Exam Week &bull; Zero Auto-Renewal
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
              One-Time Visa Interview Packs (Pay Once, Never Auto-Renews)
            </h2>
            <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
              Buy only the practice interviews you need before your embassy appointment date.
            </p>
          </div>
        )}

        <div
          className={`grid items-stretch gap-4 lg:gap-5 ${
            compactHeader ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-3"
          }`}
        >
          {oneTimePacks.map((pack) =>
            renderPlanCard(
              pack,
              pack.slug === "credit-pack-10",
              "MOST POPULAR FOR VISA APPLICANTS",
            ),
          )}
        </div>

        {/* Overseas Family / Diaspora Trust Note beneath One-Time Packs */}
        <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-[#BFDBFE] bg-gradient-to-r from-[#EFF6FF] via-white to-[#F0FDFA] p-4 text-xs leading-relaxed text-[#1E293B] shadow-2xs sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-2.5">
            <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
            <p>
              <strong>Overseas Family &amp; Diaspora Note:</strong> Paying from the USA, UK,
              Canada, or UAE for parents or family in Pakistan or India? Purchase any pack with
              your card (use code <strong className="font-mono text-[#1D4ED8]">DIASPORA15</strong>{" "}
              for 15% off $15+ packs)&mdash;they can practice immediately on any phone browser in
              Urdu, Hindi, Punjabi, or English.
            </p>
          </div>
          {!compactHeader && appliedCoupon?.code !== "DIASPORA15" && (
            <button
              type="button"
              disabled={couponBusy}
              onClick={() => void validateAndApplyCoupon("DIASPORA15", true)}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full border border-[#93C5FD] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#1D4ED8] shadow-2xs transition hover:border-[#2563EB] hover:bg-[#EFF6FF] disabled:opacity-60"
            >
              <Tag className="h-3 w-3" />
              Apply DIASPORA15 (15% Off)
            </button>
          )}
        </div>
      </section>

      {/* Section 2: Free Account ($0 — Includes 1 Free 3-Minute Diagnostic Voice Round) */}
      {!compactHeader && freePlan && (
        <section className="rounded-[22px] border border-[#99F6E4] bg-gradient-to-r from-[#F0FDFA] via-white to-[#EFF6FF] p-5 shadow-2xs sm:p-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0D9488] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-white">
                  {freePlan.name} &bull; {formatDisplayPrice(0)}
                </span>
                <span className="text-xs font-bold text-[#0F766E]">
                  1 Free 3-Minute Diagnostic Voice Round Included
                </span>
              </div>
              <h3 className="mt-2 text-lg font-extrabold text-[#0F172A] sm:text-xl">
                Test Your Readiness Free Before Choosing a Paid Pack
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#475569] sm:text-sm">
                {freePlan.description}
              </p>
              <ul className="mt-3 grid gap-2 text-xs text-slate-700 sm:grid-cols-2">
                {freePlan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <Link
                href={buildPlanHref(freePlan)}
                rel="nofollow"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0D9488] px-6 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0F766E] sm:w-auto sm:text-sm"
              >
                <span>
                  {user ? "Start Free 3-Min Diagnostic" : "Start Free 3-Min Voice Diagnostic"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Section 3: Monthly Subscriptions & Consultancy Plans */}
      {showPacks && monthlyPlans.length > 0 && (
        <section>
          <div className="mb-6">
            <h2 className="text-xl font-extrabold text-[#0F172A] sm:text-2xl">
              Monthly Subscriptions &amp; Consultancy Plans
            </h2>
            <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
              For continuous monthly speaking practice, extended 30-minute deep-probing interviews,
              or study-abroad consultancy teams. Cancel anytime in 1 click.
            </p>
          </div>
          <div className="grid items-stretch gap-4 md:grid-cols-3 lg:gap-5">
            {monthlyPlans.map((plan) =>
              renderPlanCard(plan, plan.slug === "pro-monthly", "EXTENDED 30-MIN PROBING"),
            )}
          </div>
        </section>
      )}
    </div>
  );
}
