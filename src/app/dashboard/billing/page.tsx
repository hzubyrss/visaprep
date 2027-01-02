"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Tag,
  X,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { type SupportedCurrency, useCurrency } from "@/lib/currency-context";
import {
  trackBeginCheckout,
  trackCouponApplied,
  trackPromoApplied,
  trackPurchase,
} from "@/lib/analytics";
import {
  type AppliedPromoPreview,
  computeCatalogPlanDiscountCents,
  FALLBACK_VISA_PLANS,
  KNOWN_LAUNCH_COUPONS,
  normalizeVisaCatalogPlans,
  readSavedCouponCode,
  resolveIncludedInterviews,
  resolvePlanSlugAlias,
  writeSavedCouponCode,
} from "@/lib/plans";
import { getStoredUtmAttribution } from "@/lib/utm";
import type { CatalogPlan } from "@/components/DynamicPricingCatalog";

interface LedgerEntry {
  id: number;
  entry_type: string;
  amount: number;
  balance_after: number;
  description: string;
  created_at: string;
}

interface ActiveSubscriptionRecord {
  id: number;
  status: string;
  auto_renews: boolean;
  provider: string;
  current_period_start?: string | null;
  current_period_end?: string | null;
  ends_at?: string | null;
  plan?: {
    id: number;
    slug: string;
    name: string;
    price_cents: number;
    currency: string;
    monthly_credits: number;
    max_session_minutes: number;
    billing_interval: string;
  } | null;
}

function formatPrice(cents: number, currency = "USD"): string {
  if (!cents || cents <= 0) return "Free";
  const amount = cents / 100;
  const formatted = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  return `${currency.toUpperCase() === "USD" ? "$" : `${currency.toUpperCase()} `}${formatted}`;
}

export default function BillingPage() {
  const { user, refreshUser } = useAuth();
  const { currency, setCurrency, formatDisplayPrice, isEstimatedCurrency } =
    useCurrency();
  const [visaPlans, setVisaPlans] = useState<CatalogPlan[]>([]);
  const [activeSub, setActiveSub] = useState<ActiveSubscriptionRecord | null>(
    null,
  );
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [balance, setBalance] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const [portalBusy, setPortalBusy] = useState(false);
  const [cancelBusy, setCancelBusy] = useState(false);
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);
  const [selectedPlanSlug, setSelectedPlanSlug] = useState<string>("");
  const [showPromoBox, setShowPromoBox] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoBusy, setPromoBusy] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [appliedPromo, setAppliedPromo] =
    useState<AppliedPromoPreview | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchCatalog = useCallback(async () => {
    const [visaRes, credRes, subRes] = await Promise.all([
      apiFetch<{ data: CatalogPlan[] }>("/plans?app_scope=visa_interview").catch(
        () => ({ data: FALLBACK_VISA_PLANS }),
      ),
      apiFetch<{ balance: number; ledger: LedgerEntry[] }>("/credits").catch(
        () => ({
          balance: user?.credit_balance ?? 0,
          ledger: [],
        }),
      ),
      apiFetch<{ active: ActiveSubscriptionRecord | null }>(
        "/subscriptions?product=visa_interview",
      ).catch(() => ({ active: null })),
    ]);
    return {
      plans: normalizeVisaCatalogPlans(visaRes.data || []),
      balance: credRes.balance ?? 0,
      ledger: credRes.ledger || [],
      activeSub: subRes.active ?? null,
    };
  }, [user?.credit_balance]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchCatalog();
      setVisaPlans(data.plans);
      setBalance(data.balance);
      setLedger(data.ledger);
      setActiveSub(data.activeSub);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load billing catalog.",
      );
    } finally {
      setLoading(false);
    }
  }, [fetchCatalog]);

  useEffect(() => {
    let active = true;
    fetchCatalog()
      .then((data) => {
        if (!active) return;
        setVisaPlans(data.plans);
        setBalance(data.balance);
        setLedger(data.ledger);
        setActiveSub(data.activeSub);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load billing catalog.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchCatalog]);

  const validatePromoCode = useCallback(
    async (rawCode: string, emitAnalytics = true) => {
      const cleaned = rawCode.trim().toUpperCase();
      if (!cleaned) {
        setPromoError("Enter a discount code first.");
        return;
      }

      setPromoBusy(true);
      setPromoError(null);
      try {
        const res = await apiFetch<{ data: AppliedPromoPreview }>(
          "/billing/validate-discount",
          {
            method: "POST",
            body: JSON.stringify({ code: cleaned }),
          },
        );
        setAppliedPromo(res.data);
        setPromoInput(res.data.code);
        setShowPromoBox(true);
        writeSavedCouponCode(res.data.code);
        if (emitAnalytics) {
          trackPromoApplied(
            res.data.code,
            res.data.discount_type,
            res.data.discount_value,
          );
          trackCouponApplied(res.data.code, "dashboard_billing");
        }
      } catch (err) {
        const fallback = KNOWN_LAUNCH_COUPONS[cleaned];
        const status =
          typeof err === "object" && err !== null && "status" in err
            ? Number((err as { status?: number }).status)
            : 0;
        if (fallback && (status === 0 || status === 404 || status >= 500)) {
          setAppliedPromo(fallback);
          setPromoInput(fallback.code);
          setShowPromoBox(true);
          writeSavedCouponCode(fallback.code);
          if (emitAnalytics) {
            trackCouponApplied(fallback.code, "dashboard_billing");
          }
        } else {
          setAppliedPromo(null);
          setPromoError(
            err instanceof Error ? err.message : "Invalid discount code.",
          );
        }
      } finally {
        setPromoBusy(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const planParam = resolvePlanSlugAlias(params.get("plan"));
    if (planParam) {
      queueMicrotask(() => setSelectedPlanSlug(planParam));
    }

    const checkoutState = params.get("checkout");
    const txKey = (params.get("tx") || "").trim();
    if (checkoutState === "canceled") {
      queueMicrotask(() =>
        setNotice(
          "Checkout was canceled. No charge was made — select a plan below whenever you are ready.",
        ),
      );
    } else if (checkoutState === "success" && txKey) {
      apiFetch<{
        data?: {
          id?: number;
          public_id?: string;
          status?: string;
          amount_cents?: number;
          currency?: string;
          discount_code?: string | null;
          plan?: { slug?: string; name?: string } | null;
        };
      }>(`/billing/checkout/${encodeURIComponent(txKey)}`)
        .then(async (res) => {
          const tx = res.data;
          if (
            tx &&
            ["paid", "succeeded", "completed"].includes(String(tx.status))
          ) {
            trackPurchase({
              transactionId: tx.public_id || txKey,
              slug: tx.plan?.slug || "visa_subscription",
              name: tx.plan?.name || "Visa Prep Subscription",
              amountCents:
                typeof tx.amount_cents === "number" ? tx.amount_cents : 0,
              currency: tx.currency || "USD",
              promoCode: tx.discount_code || null,
            });
            setNotice(
              "Subscription activated! Your mock interview allowance is ready now.",
            );
          } else {
            setNotice("Checkout received — refreshing your plan status...");
          }
          await Promise.all([loadData(), refreshUser()]);
        })
        .catch(() => {
          setNotice("Payment completed — refreshing your account...");
          void Promise.all([loadData(), refreshUser()]);
        });
    }

    const urlPromo = (
      params.get("coupon") ||
      params.get("promo") ||
      params.get("discount") ||
      params.get("code") ||
      ""
    )
      .trim()
      .toUpperCase();
    const effectiveInitialCoupon = urlPromo || readSavedCouponCode();
    if (effectiveInitialCoupon) {
      queueMicrotask(() => {
        setPromoInput(effectiveInitialCoupon);
        setShowPromoBox(true);
        void validatePromoCode(effectiveInitialCoupon, Boolean(urlPromo));
      });
    }
  }, [validatePromoCode, loadData, refreshUser]);

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    await validatePromoCode(promoInput, true);
  };

  const handleCheckout = async (plan: CatalogPlan) => {
    setBusySlug(plan.slug);
    setNotice(null);
    setError(null);
    try {
      const idemKey = `chk_${plan.slug}_${crypto.randomUUID()}`;
      const planDiscount = computeCatalogPlanDiscountCents(plan, appliedPromo);
      const finalCents = Math.max(0, plan.price_cents - planDiscount);
      trackBeginCheckout({
        slug: plan.slug,
        name: plan.name,
        priceCents: plan.price_cents,
        finalCents,
        currency: plan.currency,
        credits: plan.monthly_credits,
        billingInterval: plan.billing_interval,
        promoCode: appliedPromo && planDiscount > 0 ? appliedPromo.code : null,
      });
      const utmAttribution = getStoredUtmAttribution();
      const res = await apiFetch<{
        data: { checkout_url: string | null; mode: string };
        credit_balance?: number;
      }>("/billing/checkout", {
        method: "POST",
        headers: { "Idempotency-Key": idemKey },
        body: JSON.stringify({
          plan_slug: plan.slug,
          idempotency_key: idemKey,
          success_path: `/dashboard/billing?checkout=success&tx=${encodeURIComponent(idemKey)}`,
          cancel_path: "/dashboard/billing?checkout=canceled",
          ...(appliedPromo && planDiscount > 0
            ? { discount_code: appliedPromo.code }
            : {}),
          ...(utmAttribution ? { attribution: utmAttribution } : {}),
        }),
      });

      if (res.data?.checkout_url) {
        window.location.assign(res.data.checkout_url);
        return;
      }

      setNotice(
        `Activated ${plan.name} subscription. Your monthly mock interview allowance is now active.`,
      );
      await Promise.all([loadData(), refreshUser()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed.");
    } finally {
      setBusySlug(null);
    }
  };

  const handleOpenStripePortal = async () => {
    setPortalBusy(true);
    setError(null);
    try {
      const res = await apiFetch<{ data: { url: string } }>("/billing/portal", {
        method: "POST",
      });
      if (res.data?.url) {
        window.location.assign(res.data.url);
        return;
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Billing portal is available after completing a Stripe card checkout.",
      );
    } finally {
      setPortalBusy(false);
    }
  };

  const handleCancelSubscription = async () => {
    setCancelBusy(true);
    setError(null);
    setNotice(null);
    try {
      await apiFetch("/subscriptions/cancel", {
        method: "POST",
        body: JSON.stringify({ product_slug: "visa_interview", immediate: false }),
      });
      setConfirmCancelOpen(false);
      setNotice(
        "Automatic renewal has been canceled. You retain full access to your remaining mock interviews until the end of your current billing period.",
      );
      await Promise.all([loadData(), refreshUser()]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to cancel subscription right now.",
      );
    } finally {
      setCancelBusy(false);
    }
  };

  const remainingInterviews = Math.floor(Math.max(0, balance) / 2);
  const currentSubSlug = activeSub?.plan?.slug || "";
  const currentSubPriceCents = activeSub?.plan?.price_cents || 0;

  // Show consumer monthly plans + Business plan if explicitly selected via ?plan=business-teams
  const visiblePlans = [...visaPlans]
    .filter(
      (p) =>
        p.price_cents > 0 &&
        (p.slug !== "business-teams" || selectedPlanSlug === "business-teams"),
    )
    .sort((a, b) => a.price_cents - b.price_cents);

  return (
    <DashboardShell>
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl font-extrabold tracking-tight text-[#101D36] sm:text-2xl">
            Subscription &amp; Mock Interviews
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3FF] px-3 py-1 text-xs font-bold text-[#1555DB] ring-1 ring-[#BFDBFE]">
            {activeSub?.plan?.name || user?.plan?.name || "Free Account"} &bull;{" "}
            {remainingInterviews}{" "}
            {remainingInterviews === 1 ? "Mock Interview" : "Mock Interviews"}{" "}
            Available
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPromoBox((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
              appliedPromo
                ? "border-[#0D9488]/40 bg-[#F0FDFA] text-[#0D9488]"
                : showPromoBox
                  ? "border-[#1555DB] bg-[#EAF3FF] text-[#1555DB]"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Tag className="h-3.5 w-3.5" />
            {appliedPromo ? `Code: ${appliedPromo.code}` : "Promo Code"}
          </button>

          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
            aria-label="Billing display currency"
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#101D36] outline-none focus:border-[#1555DB]"
          >
            <option value="USD">USD ($)</option>
            <option value="PKR">PKR (₨ est.)</option>
            <option value="INR">INR (₹ est.)</option>
          </select>

          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            aria-label="Refresh billing"
            title="Refresh"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Expandable Promo Code Input */}
      {(showPromoBox || appliedPromo) && (
        <form
          onSubmit={handleApplyPromo}
          className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-[#DCE8F8] bg-white px-3.5 py-2.5 shadow-2xs"
        >
          <input
            type="text"
            value={promoInput}
            onChange={(e) => {
              setPromoInput(e.target.value.toUpperCase());
              if (promoError) setPromoError(null);
            }}
            placeholder="Enter promo code"
            aria-label="Discount code"
            className="min-w-[160px] flex-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#101D36] outline-none focus:border-[#1555DB] sm:max-w-[220px]"
          />
          <button
            type="submit"
            disabled={promoBusy}
            className="inline-flex cursor-pointer items-center rounded-xl bg-[#1555DB] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#1146B8] disabled:opacity-60"
          >
            {promoBusy ? "Checking..." : "Apply"}
          </button>
          {appliedPromo && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0D9488]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Code {appliedPromo.code} applied &mdash;{" "}
              {appliedPromo.discount_type === "percentage"
                ? `${appliedPromo.discount_value}% OFF`
                : `${formatPrice(appliedPromo.discount_value, "USD")} OFF`}
            </span>
          )}
          {promoError && (
            <span className="text-xs font-semibold text-red-600">
              {promoError}
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setAppliedPromo(null);
              setPromoInput("");
              setPromoError(null);
              setShowPromoBox(false);
              writeSavedCouponCode(null);
            }}
            aria-label="Close promo code"
            className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </form>
      )}

      {notice && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {notice}
        </div>
      )}
      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Active Subscription Management Card */}
      {activeSub && (
        <section className="mt-4 rounded-2xl border border-[#CFE2FF] bg-[#F8FBFF] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#1555DB]">
                  Current Subscription
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    activeSub.auto_renews
                      ? "bg-[#E6F7F5] text-[#0D9488]"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {activeSub.auto_renews
                    ? "Active • Auto-Renews Monthly"
                    : "Canceled • Active Until Period End"}
                </span>
              </div>
              <h2 className="mt-1 text-lg font-extrabold text-[#101D36]">
                {activeSub.plan?.name || "Monthly Subscription"} (
                {formatPrice(
                  activeSub.plan?.price_cents || 0,
                  activeSub.plan?.currency || "USD",
                )}
                /month)
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                {activeSub.current_period_end
                  ? activeSub.auto_renews
                    ? `Next monthly billing & allowance renewal: ${new Date(
                        activeSub.current_period_end,
                      ).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}`
                    : `Access remains active through: ${new Date(
                        activeSub.current_period_end,
                      ).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}`
                  : "Monthly recurring subscription"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {activeSub.provider === "stripe" && (
                <button
                  type="button"
                  disabled={portalBusy}
                  onClick={handleOpenStripePortal}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-bold text-[#101D36] transition hover:bg-slate-50 disabled:opacity-60"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#1555DB]" />
                  <span>
                    {portalBusy ? "Opening..." : "Manage Payment Method"}
                  </span>
                </button>
              )}

              {activeSub.auto_renews && !confirmCancelOpen && (
                <button
                  type="button"
                  onClick={() => setConfirmCancelOpen(true)}
                  className="inline-flex cursor-pointer items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-600"
                >
                  Cancel Subscription
                </button>
              )}
            </div>
          </div>

          {confirmCancelOpen && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-white p-3.5 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  Cancel monthly auto-renewal? You will keep your remaining mock
                  interviews through the end of your current paid period.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmCancelOpen(false)}
                  className="cursor-pointer rounded-full border border-slate-200 px-3 py-1.5 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Keep Plan
                </button>
                <button
                  type="button"
                  disabled={cancelBusy}
                  onClick={handleCancelSubscription}
                  className="cursor-pointer rounded-full bg-red-600 px-3.5 py-1.5 font-bold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  {cancelBusy ? "Canceling..." : "Confirm Cancel"}
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {loading ? (
        <WorkspaceLoader label="Loading subscription plans..." />
      ) : (
        <section className="mt-5">
          <div className="grid items-stretch gap-5 md:grid-cols-3">
            {visiblePlans.map((plan) => {
              const discountCents = computeCatalogPlanDiscountCents(
                plan,
                appliedPromo,
              );
              const finalCents = Math.max(0, plan.price_cents - discountCents);
              const hasDiscount = discountCents > 0;
              const isRecommended =
                plan.slug === "standard-monthly" || plan.is_featured;
              const isSelectedFromQuery = selectedPlanSlug === plan.slug;
              const isCurrentPlan =
                currentSubSlug === plan.slug && Boolean(activeSub?.auto_renews);
              const isUpgrade =
                Boolean(activeSub) &&
                currentSubPriceCents > 0 &&
                plan.price_cents > currentSubPriceCents;
              const interviewsCount = resolveIncludedInterviews(plan);

              return (
                <div
                  key={plan.slug}
                  className={`flex min-w-0 flex-col justify-between rounded-2xl border p-5 sm:p-6 ${
                    isSelectedFromQuery || isRecommended
                      ? "border-2 border-[#1555DB] bg-gradient-to-b from-[#EAF3FF]/65 to-white shadow-[0_14px_32px_-14px_rgba(21,85,219,0.28)]"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-1.5">
                      {isRecommended && (
                        <span className="inline-flex items-center rounded-full bg-[#1555DB] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">
                          Recommended
                        </span>
                      )}
                      {isSelectedFromQuery && (
                        <span className="inline-flex items-center rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0D9488] ring-1 ring-[#99F6E4]">
                          Selected
                        </span>
                      )}
                      {isCurrentPlan && (
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-slate-700">
                          Current Plan
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-extrabold text-[#101D36]">
                      {plan.name}
                    </h2>
                    {plan.description && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        {plan.description}
                      </p>
                    )}

                    <div className="mt-3 flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                      <span className="text-3xl leading-tight font-extrabold text-[#101D36]">
                        {finalCents === 0 ? "Free" : formatDisplayPrice(finalCents)}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        /month
                      </span>
                      {hasDiscount && (
                        <span className="text-sm font-semibold text-slate-400 line-through">
                          {formatDisplayPrice(plan.price_cents)}
                        </span>
                      )}
                    </div>

                    {isEstimatedCurrency && finalCents > 0 && (
                      <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                        Billed as {formatPrice(finalCents, plan.currency)}{" "}
                        USD/month
                      </div>
                    )}

                    <div className="mt-3 rounded-xl bg-[#EAF3FF] px-3 py-1.5 text-xs font-extrabold text-[#1555DB]">
                      {interviewsCount === 1
                        ? "1 Mock Interview / month"
                        : `${interviewsCount} Mock Interviews / month`}{" "}
                      &bull; up to {plan.max_session_minutes || 15} min each
                    </div>

                    <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                      {(plan.features || []).map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="mb-2.5 flex items-center gap-1.5 text-[11px] leading-4 text-slate-500">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                      <span>
                        Monthly USD subscription &bull; Automatically renews
                        each month until canceled in your account.
                      </span>
                    </p>
                    <button
                      type="button"
                      disabled={busySlug !== null || isCurrentPlan}
                      onClick={() => handleCheckout(plan)}
                      className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm ${
                        isCurrentPlan
                          ? "border border-slate-200 bg-slate-100 text-slate-500"
                          : isRecommended || isSelectedFromQuery
                            ? "bg-[#1555DB] text-white shadow-sm hover:bg-[#1146B8]"
                            : "border-[1.5px] border-[#1555DB] bg-white text-[#1555DB] hover:bg-[#EAF3FF]"
                      }`}
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      {busySlug === plan.slug
                        ? "Processing..."
                        : isCurrentPlan
                          ? "Current Active Plan"
                          : isUpgrade
                            ? `Upgrade to ${plan.name}`
                            : `Get ${plan.name}`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Allowance & Billing History */}
      {ledger.length > 0 && (
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-3.5">
            <h2 className="text-sm font-bold text-[#101D36]">
              Interview Allowance Activity
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {ledger.map((row) => (
              <div
                key={row.id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-900 sm:text-sm">
                    {row.description}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {new Date(row.created_at).toLocaleString()}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-xs font-bold sm:text-sm ${
                      row.amount >= 0 ? "text-[#0D9488]" : "text-slate-700"
                    }`}
                  >
                    {row.amount >= 0 ? `+${row.amount}` : row.amount} cr
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Balance: {row.balance_after}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </DashboardShell>
  );
}
