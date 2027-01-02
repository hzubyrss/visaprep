"use client";

import Link from "next/link";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Crown,
  Handshake,
  Headphones,
  Layers,
  Loader2,
  Mic,
  Plane,
  ShieldCheck,
  Star,
  Tag,
  X,
  Zap,
} from "lucide-react";
import { CountryFlag } from "@/components/CountryFlag";
import type { CatalogPlan } from "@/components/DynamicPricingCatalog";
import { AffiliateClickTracker } from "@/components/affiliate/AffiliateClickTracker";
import { trackCouponApplied } from "@/lib/analytics";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { type SupportedCurrency, useCurrency } from "@/lib/currency-context";
import {
  type AppliedPromoPreview,
  computeCatalogPlanDiscountCents,
  KNOWN_LAUNCH_COUPONS,
  normalizeVisaCatalogPlans,
  readSavedCouponCode,
  resolveIncludedInterviews,
  writeSavedCouponCode,
} from "@/lib/plans";
import { loadPendingReferral, savePendingReferral } from "@/lib/referral";

export interface PricingFaqItem {
  q: string;
  a: string;
}

const CURRENCY_PILLS: {
  code: SupportedCurrency;
  label: string;
  flag: "us" | "pk" | "in";
}[] = [
  { code: "USD", label: "USD ($)", flag: "us" },
  { code: "PKR", label: "PKR (₨)", flag: "pk" },
  { code: "INR", label: "INR (₹)", flag: "in" },
];

const CONSUMER_PLAN_ORDER: Record<string, number> = {
  "basic-monthly": 1,
  "standard-monthly": 2,
  "premium-monthly": 3,
};

function formatUsdExact(cents: number, currency = "USD"): string {
  if (!cents || cents <= 0) return "$0";
  const amount = cents / 100;
  const formatted = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  const symbol = currency.toUpperCase() === "USD" ? "$" : `${currency.toUpperCase()} `;
  return `${symbol}${formatted}`;
}

function PlanTierIcon({ slug }: { slug: string }) {
  if (slug === "basic-monthly") {
    return <Layers className="h-5 w-5 text-[#1555DB]" strokeWidth={2.2} />;
  }
  if (slug === "standard-monthly") {
    return <Zap className="h-5 w-5 text-[#1555DB]" strokeWidth={2.2} />;
  }
  return <Star className="h-5 w-5 text-[#1555DB]" strokeWidth={2.2} />;
}

interface PricingPageClientProps {
  initialPlans: CatalogPlan[];
  faqs: PricingFaqItem[];
}

export function PricingPageClient({
  initialPlans,
  faqs,
}: PricingPageClientProps) {
  const { user } = useAuth();
  const { currency, setCurrency, formatDisplayPrice, isEstimatedCurrency } =
    useCurrency();

  const [plans, setPlans] = useState<CatalogPlan[]>(() =>
    normalizeVisaCatalogPlans(initialPlans),
  );
  const [loading, setLoading] = useState(initialPlans.length === 0);

  // Promo & Affiliate state
  const [promoExpanded, setPromoExpanded] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponBusy, setCouponBusy] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [appliedCoupon, setAppliedCoupon] =
    useState<AppliedPromoPreview | null>(null);
  const [activeReferralCode, setActiveReferralCode] = useState<string>("");

  // FAQ independent accordion state (first question open by default on left)
  const [openFaqIndices, setOpenFaqIndices] = useState<Record<number, boolean>>(
    { 0: true },
  );

  // Always hydrate latest active plans from the backend single source of truth
  useEffect(() => {
    let active = true;
    apiFetch<{ data: CatalogPlan[] }>("/plans?app_scope=visa_interview")
      .then((res) => {
        if (active && Array.isArray(res.data) && res.data.length > 0) {
          setPlans(normalizeVisaCatalogPlans(res.data));
        }
      })
      .catch(() => {
        // Keep SSR / fallback catalog when offline
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const validateAndApplyCoupon = useCallback(
    async (rawCode: string, emitEvent = true) => {
      const cleaned = rawCode.trim().toUpperCase();
      if (!cleaned) {
        setCouponError("Please enter a partner or promo code.");
        return;
      }

      setCouponBusy(true);
      setCouponError(null);
      try {
        const res = await apiFetch<{ data: AppliedPromoPreview }>(
          "/billing/preview-discount",
          {
            method: "POST",
            body: JSON.stringify({ code: cleaned, app_scope: "visa_interview" }),
          },
        );
        const promo = res.data;
        setAppliedCoupon(promo);
        setCouponInput(promo.code);
        setPromoExpanded(true);
        writeSavedCouponCode(promo.code);
        if (emitEvent) {
          trackCouponApplied(promo.code, "public_pricing");
        }
      } catch (err) {
        const fallback = KNOWN_LAUNCH_COUPONS[cleaned];
        const status =
          typeof err === "object" && err !== null && "status" in err
            ? Number((err as { status?: number }).status)
            : 0;
        if (fallback && (status === 0 || status === 404 || status >= 500)) {
          setAppliedCoupon(fallback);
          setCouponInput(fallback.code);
          setPromoExpanded(true);
          writeSavedCouponCode(fallback.code);
          if (emitEvent) {
            trackCouponApplied(fallback.code, "public_pricing");
          }
        } else {
          setAppliedCoupon(null);
          setCouponError(
            err instanceof Error && err.message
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

  // Detect affiliate ?ref= links & ?coupon= / saved promo codes after mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const urlRef = (params.get("ref") || "").trim().toUpperCase();
    const urlCoupon = (
      params.get("coupon") ||
      params.get("promo") ||
      ""
    )
      .trim()
      .toUpperCase();

    queueMicrotask(() => {
      if (urlRef) {
        savePendingReferral(urlRef, "visaprep", "web_link");
        setActiveReferralCode(urlRef);
      } else {
        const pending = loadPendingReferral("visaprep");
        if (pending?.code) {
          setActiveReferralCode(pending.code);
        } else {
          try {
            const sessionRef = (
              window.sessionStorage.getItem("vp_affiliate_ref") || ""
            )
              .trim()
              .toUpperCase();
            if (sessionRef) setActiveReferralCode(sessionRef);
          } catch {
            // Ignore storage errors
          }
        }
      }

      if (urlCoupon) {
        setCouponInput(urlCoupon);
        setPromoExpanded(true);
        void validateAndApplyCoupon(urlCoupon, true);
        return;
      }

      const storedCoupon = readSavedCouponCode();
      if (storedCoupon) {
        setCouponInput(storedCoupon);
        void validateAndApplyCoupon(storedCoupon, false);
      }
    });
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

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Select the 3 consumer monthly subscription packages from the backend catalog
  const consumerPlans = plans
    .filter(
      (p) =>
        p.price_cents > 0 &&
        p.billing_interval === "monthly" &&
        p.slug !== "business-teams" &&
        p.tier !== "business",
    )
    .sort((a, b) => {
      const oa = CONSUMER_PLAN_ORDER[a.slug] ?? 99;
      const ob = CONSUMER_PLAN_ORDER[b.slug] ?? 99;
      if (oa !== ob) return oa - ob;
      return a.price_cents - b.price_cents;
    })
    .slice(0, 3);

  const buildPlanHref = (planSlug: string): string => {
    const billingQuery = new URLSearchParams({ plan: planSlug });
    if (appliedCoupon?.code) {
      billingQuery.set("coupon", appliedCoupon.code);
    }
    const billingTarget = `/dashboard/billing?${billingQuery.toString()}`;
    if (user) {
      return billingTarget;
    }
    const authQuery = new URLSearchParams({
      next: billingTarget,
      plan: planSlug,
    });
    if (appliedCoupon?.code) {
      authQuery.set("coupon", appliedCoupon.code);
    }
    if (activeReferralCode) {
      authQuery.set("ref", activeReferralCode);
    }
    return `/login?${authQuery.toString()}`;
  };

  const buildFreeInterviewHref = (): string => {
    if (user) {
      return "/dashboard/start?category=visa&diagnostic=1";
    }
    const authQuery = new URLSearchParams({
      visa: "f1",
      next: "/dashboard/start?category=visa&diagnostic=1",
    });
    if (appliedCoupon?.code) {
      authQuery.set("coupon", appliedCoupon.code);
    }
    if (activeReferralCode) {
      authQuery.set("ref", activeReferralCode);
    }
    return `/register?${authQuery.toString()}`;
  };

  const leftColumnFaqs = faqs
    .map((item, index) => ({ item, index }))
    .filter((_, i) => i % 2 === 0);
  const rightColumnFaqs = faqs
    .map((item, index) => ({ item, index }))
    .filter((_, i) => i % 2 === 1);

  return (
    <div className="bg-white">
      <AffiliateClickTracker />

      {/* 1. Currency Selector + Compact Expandable Affiliate/Promo Option */}
      <section className="mx-auto max-w-[1140px] px-4 pt-6 pb-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <span className="text-xs font-semibold text-[#475569] sm:text-[13px]">
              Choose Currency:
            </span>
            <div
              className="inline-flex flex-wrap items-center justify-center gap-2"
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
                    className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition sm:text-[13px] ${
                      active
                        ? "bg-[#1555DB] text-white shadow-[0_6px_16px_-4px_rgba(21,85,219,0.45)]"
                        : "border border-[#D8E5F8] bg-white text-[#101D36] shadow-2xs hover:border-[#1555DB]/50 hover:bg-[#F8FBFF]"
                    }`}
                  >
                    <CountryFlag
                      country={pill.flag}
                      circular
                      className="h-4 w-4 shrink-0"
                    />
                    <span className="whitespace-nowrap">{pill.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {isEstimatedCurrency && (
            <p className="text-center text-xs text-[#475569]">
              Approx. {currency} display estimates shown for convenience &bull;
              Subscriptions bill in USD at checkout.
            </p>
          )}

          {/* Compact Affiliate & Promo Code Toggle */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {activeReferralCode && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/30 bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0D9488]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Partner referral active ({activeReferralCode})
                </span>
              )}

              {appliedCoupon ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/35 bg-[#F0FDFA] px-3.5 py-1 text-xs font-bold text-[#0D9488]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Code {appliedCoupon.code} applied (
                    {appliedCoupon.discount_type === "percentage"
                      ? `${appliedCoupon.discount_value}% OFF`
                      : `${formatUsdExact(appliedCoupon.discount_value)} OFF`}
                    )
                  </span>
                  <button
                    type="button"
                    onClick={handleClearCoupon}
                    aria-label="Remove promo code"
                    className="ml-0.5 inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-[#0D9488] hover:bg-[#CCFBF1]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPromoExpanded((prev) => !prev)}
                  aria-expanded={promoExpanded}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#1555DB] transition hover:underline"
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span>Have a partner or promo code?</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      promoExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
              )}
            </div>

            {promoExpanded && !appliedCoupon && (
              <form
                onSubmit={handleCouponSubmit}
                className="mt-1 flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#D8E5F8] bg-[#F8FBFF] p-1.5 shadow-2xs"
              >
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value.toUpperCase());
                    if (couponError) setCouponError(null);
                  }}
                  placeholder="Enter code"
                  aria-label="Partner or promo code"
                  className="h-8 w-40 rounded-full border border-[#CBD5E1] bg-white px-3.5 text-xs font-bold uppercase tracking-wide text-[#101D36] outline-none focus:border-[#1555DB] sm:w-48"
                />
                <button
                  type="submit"
                  disabled={couponBusy}
                  className="inline-flex h-8 cursor-pointer items-center justify-center rounded-full bg-[#1555DB] px-4 text-xs font-bold text-white transition hover:bg-[#1146B8] disabled:opacity-60"
                >
                  {couponBusy ? "Applying..." : "Apply"}
                </button>
              </form>
            )}

            {couponError && (
              <p className="text-xs font-semibold text-red-600" role="alert">
                {couponError}
              </p>
            )}
          </div>
        </div>

        {/* 2. Three Equal-Height Monthly Subscription Cards */}
        {loading && consumerPlans.length === 0 ? (
          <div className="mt-10 flex items-center justify-center gap-2.5 py-14 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin text-[#1555DB]" />
            <span>Loading subscription plans...</span>
          </div>
        ) : (
          <div className="mt-8 grid items-stretch gap-5 md:grid-cols-3 lg:gap-6">
            {consumerPlans.map((plan) => {
              const isRecommended =
                plan.slug === "standard-monthly" || plan.is_featured;
              const interviewsCount = resolveIncludedInterviews(plan);
              const interviewLabel =
                interviewsCount === 1
                  ? "1 Mock Interview / month"
                  : `${interviewsCount} Mock Interviews / month`;
              const discountCents = computeCatalogPlanDiscountCents(
                plan,
                appliedCoupon,
              );
              const finalCents = Math.max(0, plan.price_cents - discountCents);
              const hasDiscount = discountCents > 0;
              const ctaText = `Get ${plan.name}`;

              return (
                <div
                  key={plan.slug}
                  className={`relative flex h-full flex-col overflow-hidden rounded-[22px] transition ${
                    isRecommended
                      ? "border-2 border-[#1555DB] bg-gradient-to-b from-[#EAF3FF]/85 via-[#F4F9FF] to-white shadow-[0_20px_48px_-14px_rgba(21,85,219,0.28)] md:-my-2"
                      : "border border-[#DCE6F5] bg-white shadow-[0_12px_30px_-14px_rgba(16,29,54,0.09)] hover:border-[#1555DB]/45"
                  }`}
                >
                  {/* Recommended Top Cap */}
                  {isRecommended && (
                    <div className="flex items-center justify-center gap-1.5 bg-[#1555DB] px-4 py-2 text-[11px] font-extrabold uppercase tracking-widest text-white">
                      <Crown className="h-3.5 w-3.5 text-white" />
                      <span>RECOMMENDED</span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6 md:p-5 lg:p-7">
                    {/* Card Header: Icon + Plan Name + Short Subtitle */}
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                          isRecommended ? "bg-[#D8E8FF]" : "bg-[#EAF3FF]"
                        }`}
                      >
                        <PlanTierIcon slug={plan.slug} />
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-xl font-extrabold tracking-tight text-[#101D36]">
                          {plan.name}
                        </h2>
                        {plan.description && (
                          <p className="mt-0.5 text-xs leading-snug font-medium text-[#475569]">
                            {plan.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Price Row */}
                    <div className="mt-5 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                      <span className="text-[38px] leading-none font-extrabold tracking-tight text-[#101D36] sm:text-[42px]">
                        {formatDisplayPrice(finalCents)}
                      </span>
                      <span className="text-sm font-semibold text-[#475569]">
                        /month
                      </span>
                      {hasDiscount && (
                        <span className="ml-1 text-sm font-semibold text-slate-400 line-through">
                          {formatDisplayPrice(plan.price_cents)}
                        </span>
                      )}
                    </div>

                    {isEstimatedCurrency && (
                      <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                        Billed as {formatUsdExact(finalCents, plan.currency)}{" "}
                        USD/month
                      </p>
                    )}

                    {/* Included Mock Interviews Pill + Max Duration */}
                    <div
                      className={`mt-4 rounded-xl px-3.5 py-2 text-center text-xs font-extrabold text-[#1555DB] sm:text-[13px] ${
                        isRecommended ? "bg-[#D8E8FF]" : "bg-[#EAF3FF]"
                      }`}
                    >
                      {interviewLabel}
                    </div>
                    <p className="mt-1.5 text-center text-[11px] font-medium text-[#64748B]">
                      Up to {plan.max_session_minutes || 15} minutes per live AI
                      interview
                    </p>

                    {/* Feature List */}
                    <ul className="mt-5 flex-1 space-y-3 border-t border-[#E2EBF8] pt-5 text-[13px] leading-5 font-medium text-[#1E293B]">
                      {(plan.features || []).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                            strokeWidth={2.75}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Clear Recurring Billing Disclosure + Aligned CTA */}
                    <div className="mt-6 pt-1">
                      <Link
                        href={buildPlanHref(plan.slug)}
                        rel="nofollow"
                        className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                          isRecommended
                            ? "bg-[#1555DB] text-white shadow-[0_10px_22px_-6px_rgba(21,85,219,0.5)] hover:bg-[#1146B8]"
                            : "border-[1.5px] border-[#1555DB] bg-white text-[#1555DB] hover:bg-[#EAF3FF]"
                        }`}
                      >
                        <span>{ctaText}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <p className="mt-2.5 text-center text-[11px] text-[#64748B]">
                        Monthly subscription &bull; Renews automatically
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 3. Compact Free Interview Promotional Section */}
        <div className="mt-8 rounded-[20px] border border-[#D4E4FC] bg-[#EAF3FF] px-5 py-4 shadow-2xs sm:px-7 sm:py-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#1555DB] shadow-2xs ring-1 ring-[#D4E4FC]">
                <Mic className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-[#101D36] sm:text-lg">
                  Experience Visa Prep for Free
                </h2>
                <p className="mt-0.5 text-xs font-medium text-[#475569] sm:text-sm">
                  Try a free 3-minute AI mock interview.
                </p>
              </div>
            </div>

            <div className="flex w-full items-center gap-5 sm:w-auto">
              <span
                aria-hidden="true"
                className="hidden h-9 w-px bg-[#C4DAFA] md:block"
              />
              <Link
                href={buildFreeInterviewHref()}
                rel="nofollow"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#1555DB] px-6 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(21,85,219,0.48)] transition hover:bg-[#1146B8] sm:w-auto"
              >
                <span>Start Free Interview</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4. Three Simple Trust Indicators */}
        <div className="mt-7 grid grid-cols-1 gap-4 rounded-2xl border border-[#EEF3FA] bg-white px-4 py-4 sm:grid-cols-3 sm:divide-x sm:divide-[#E2E8F0] sm:border-0 sm:px-0">
          <div className="flex items-center justify-start gap-3.5 sm:justify-center sm:px-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-[#1555DB]">
              <ShieldCheck className="h-5 w-5" strokeWidth={2.1} />
            </span>
            <div>
              <div className="text-sm font-extrabold text-[#101D36]">
                Secure Payments
              </div>
              <p className="text-xs text-[#64748B]">
                Protected payment processing.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-start gap-3.5 sm:justify-center sm:px-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-[#1555DB]">
              <Zap className="h-5 w-5" strokeWidth={2.1} />
            </span>
            <div>
              <div className="text-sm font-extrabold text-[#101D36]">
                Instant Access
              </div>
              <p className="text-xs text-[#64748B]">
                Start practicing right away.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-start gap-3.5 sm:justify-center sm:px-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-[#1555DB]">
              <Headphones className="h-5 w-5" strokeWidth={2.1} />
            </span>
            <div>
              <div className="text-sm font-extrabold text-[#101D36]">
                Customer Support
              </div>
              <p className="text-xs text-[#64748B]">We&apos;re here to help.</p>
            </div>
          </div>
        </div>

        {/* 5. Business & Institutions Dark-Blue Banner */}
        <div className="relative mt-7 overflow-hidden rounded-[22px] bg-gradient-to-r from-[#101D36] via-[#12336B] to-[#1555DB] px-6 py-7 text-white shadow-[0_18px_42px_-16px_rgba(16,29,54,0.45)] sm:px-8 sm:py-8">
          {/* Subtle Decorative Flight Trail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-4 hidden items-center gap-2 opacity-35 sm:flex"
          >
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-white" />
            <Plane className="h-4 w-4 text-white" />
          </div>

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:items-center sm:gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xs">
                <Handshake className="h-7 w-7 text-white" strokeWidth={1.85} />
              </div>
              <span
                aria-hidden="true"
                className="hidden h-14 w-px bg-white/20 sm:block"
              />
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#BFDBFE]">
                  VISA PREP FOR BUSINESS
                </div>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  Are You a Visa or Education Consultant?
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-blue-100 sm:text-sm">
                  Get special plans for your agency, institution or team.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/for-consultants"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2 text-xs font-extrabold text-[#101D36] shadow-sm transition hover:bg-[#EAF3FF] sm:text-sm"
              >
                <span>Business Plans</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#1555DB]" />
              </Link>
              <Link
                href="/affiliate"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/45 bg-white/5 px-5 py-2 text-xs font-bold text-white transition hover:bg-white/15 sm:text-sm"
              >
                <span>Become a Partner</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Compact Two-Column FAQ Accordion */}
      <section className="mx-auto max-w-[1140px] px-4 pt-6 pb-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#101D36] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-1.5 text-xs text-[#64748B] sm:text-sm">
            Quick answers to common questions about our plans and billing.
          </p>
        </div>

        <div className="mt-7 grid items-start gap-3.5 md:grid-cols-2 md:gap-4">
          {[leftColumnFaqs, rightColumnFaqs].map((column, colIdx) => (
            <div key={colIdx} className="space-y-3.5">
              {column.map(({ item, index }) => {
                const isOpen = Boolean(openFaqIndices[index]);
                const panelId = `pricing-faq-panel-${index}`;
                const btnId = `pricing-faq-btn-${index}`;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#E2EBF8] bg-[#FBFDFF] transition hover:border-[#BFD5F8]"
                  >
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        onClick={() => toggleFaq(index)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-sm font-bold text-[#101D36] transition hover:text-[#1555DB]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#1555DB] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        className="border-t border-[#EAF1FC] bg-white px-5 py-3.5 text-xs leading-6 text-[#475569] sm:text-[13px]"
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
