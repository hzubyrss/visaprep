"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, CheckCircle2, CreditCard, RefreshCw, Sparkles, Tag, X } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";
import { ApiError, apiFetch } from "@/lib/api";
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

function formatPrice(cents: number, currency = "USD"): string {
  if (!cents || cents <= 0) return "Free";
  const amount = cents / 100;
  const formatted = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  return `${currency.toUpperCase() === "USD" ? "$" : `${currency.toUpperCase()} `}${formatted}`;
}

export default function BillingPage() {
  const { user, refreshUser } = useAuth();
  const { currency, setCurrency, formatDisplayPrice, isEstimatedCurrency } = useCurrency();
  const [visaPlans, setVisaPlans] = useState<CatalogPlan[]>([]);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [balance, setBalance] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const [selectedPlanSlug, setSelectedPlanSlug] = useState<string>("");
  const [showPromoBox, setShowPromoBox] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoBusy, setPromoBusy] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromoPreview | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchCatalog = useCallback(async () => {
    const [visaRes, credRes] = await Promise.all([
      apiFetch<{ data: CatalogPlan[] }>("/plans?app_scope=visa_interview").catch(() => ({
        data: FALLBACK_VISA_PLANS,
      })),
      apiFetch<{ balance: number; ledger: LedgerEntry[] }>("/credits").catch(() => ({
        balance: user?.credit_balance ?? 0,
        ledger: [],
      })),
    ]);
    return {
      plans: normalizeVisaCatalogPlans(visaRes.data || []),
      balance: credRes.balance ?? 0,
      ledger: credRes.ledger || [],
    };
  }, [user?.credit_balance]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchCatalog();
      setVisaPlans(data.plans);
      setBalance(data.balance);
      setLedger(data.ledger);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load billing catalog.");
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
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "Failed to load billing catalog.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchCatalog]);

  const validatePromoCode = useCallback(async (rawCode: string, emitAnalytics = true) => {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) {
      setPromoError("Enter a discount code first.");
      return;
    }

    setPromoBusy(true);
    setPromoError(null);
    try {
      const res = await apiFetch<{ data: AppliedPromoPreview }>("/billing/validate-discount", {
        method: "POST",
        body: JSON.stringify({ code: cleaned }),
      });
      setAppliedPromo(res.data);
      setPromoInput(res.data.code);
      setShowPromoBox(true);
      writeSavedCouponCode(res.data.code);
      if (emitAnalytics) {
        trackCouponApplied(res.data.code, "dashboard_billing");
        trackPromoApplied(res.data.code, res.data.discount_type, res.data.discount_value);
      }
    } catch (err) {
      const fallback = KNOWN_LAUNCH_COUPONS[cleaned];
      if (fallback) {
        setAppliedPromo(fallback);
        setPromoInput(fallback.code);
        setShowPromoBox(true);
        writeSavedCouponCode(fallback.code);
        if (emitAnalytics) {
          trackCouponApplied(fallback.code, "dashboard_billing");
          trackPromoApplied(fallback.code, fallback.discount_type, fallback.discount_value);
        }
      } else {
        setAppliedPromo(null);
        setPromoError(
          err instanceof ApiError && err.message ? err.message : "Invalid discount code.",
        );
      }
    } finally {
      setPromoBusy(false);
    }
  }, []);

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
          "Checkout was canceled. No charge was made — you can apply CONFIDENT15 (15% off) or try the $5 1-Interview Trial Pack below.",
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
          if (tx && ["paid", "succeeded", "completed"].includes(String(tx.status))) {
            trackPurchase({
              transactionId: tx.public_id || txKey,
              slug: tx.plan?.slug || "visa_pack",
              name: tx.plan?.name || "VisaPrepAI Practice Pack",
              amountCents: typeof tx.amount_cents === "number" ? tx.amount_cents : 0,
              currency: tx.currency || "USD",
              promoCode: tx.discount_code || null,
            });
            setNotice("Payment verified! Your VisaPrepAI interview credits are active now.");
          } else {
            setNotice("Checkout received — refreshing your credit balance...");
          }
          await Promise.all([loadData(), refreshUser()]);
        })
        .catch(() => {});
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
          ...(appliedPromo && planDiscount > 0 ? { discount_code: appliedPromo.code } : {}),
          ...(utmAttribution ? { attribution: utmAttribution } : {}),
        }),
      });

      if (res.data?.checkout_url) {
        window.location.assign(res.data.checkout_url);
        return;
      }

      setNotice(`Activated ${plan.name}. Your credits have been updated.`);
      await Promise.all([loadData(), refreshUser()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed.");
    } finally {
      setBusySlug(null);
    }
  };

  return (
    <DashboardShell>
      {/* Clean Single-Row Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
            Plans &amp; Credits
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8] ring-1 ring-[#BFDBFE]">
            {user?.plan?.name || "Free Account"} &bull; {balance} Credits
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPromoBox((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
              appliedPromo
                ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                : showPromoBox
                  ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]"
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
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0F172A] outline-none focus:border-[#2563EB]"
          >
            <option value="USD">USD ($)</option>
            <option value="PKR">PKR (Rs est.)</option>
            <option value="INR">INR (₹ est.)</option>
          </select>

          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            aria-label="Refresh credits"
            title="Refresh"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Collapsible Compact Promo Code Input (Only visible when clicked or applied) */}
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
            className="min-w-[160px] flex-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#0F172A] outline-none focus:border-[#2563EB] sm:max-w-[220px]"
          />
          <button
            type="submit"
            disabled={promoBusy}
            className="inline-flex cursor-pointer items-center rounded-xl bg-[#2563EB] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#1D4ED8] disabled:opacity-60"
          >
            {promoBusy ? "Checking..." : "Apply"}
          </button>
          {appliedPromo && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Code {appliedPromo.code} applied &mdash;{" "}
              {appliedPromo.discount_type === "percentage"
                ? `${appliedPromo.discount_value}% OFF`
                : `${formatPrice(appliedPromo.discount_value, "USD")} OFF`}
            </span>
          )}
          {promoError && <span className="text-xs font-semibold text-red-600">{promoError}</span>}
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

      {loading ? (
        <WorkspaceLoader label="Loading plans &amp; credit packs..." />
      ) : (
        <section className="mt-4">
          {/* 1-Click Welcome Discount & South Asia Debit Card Reassurance Strip */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/80 px-4 py-3 text-xs text-[#1E3A8A]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 font-extrabold text-[#1D4ED8]">
                <Sparkles className="h-3.5 w-3.5" />
                One-Time Packs Available (From $5 &bull; No Monthly Auto-Renewal)
              </span>
              <span className="text-slate-600">
                Works with SadaPay, NayaPay, Meezan, HBL, HDFC, ICICI &amp; SBI Visa/Mastercard debit cards (enable Online/International E-Commerce in bank app).
              </span>
            </div>
            {!appliedPromo && (
              <button
                type="button"
                disabled={promoBusy}
                onClick={() => void validatePromoCode("CONFIDENT15", true)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-2xs transition hover:bg-[#1E40AF] disabled:opacity-60"
              >
                <Tag className="h-3 w-3" />
                Apply 15% Welcome Offer (CONFIDENT15)
              </button>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...visaPlans]
              .filter((p) => p.price_cents > 0)
              .sort((a, b) => {
                const aOne = a.billing_interval === "one_time" ? 0 : 1;
                const bOne = b.billing_interval === "one_time" ? 0 : 1;
                if (aOne !== bOne) return aOne - bOne;
                return a.price_cents - b.price_cents;
              })
              .map((plan) => {
                const discountCents = computeCatalogPlanDiscountCents(plan, appliedPromo);
                const finalCents = Math.max(0, plan.price_cents - discountCents);
                const hasDiscount = discountCents > 0;
                const isOneTime = plan.billing_interval === "one_time";
                const isSelectedFromQuery = selectedPlanSlug === plan.slug;
                return (
                  <div
                    key={plan.slug}
                    className={`flex min-w-0 flex-col justify-between rounded-2xl border bg-white p-5 sm:p-6 ${
                      isSelectedFromQuery || plan.slug === "credit-pack-10" || plan.is_featured
                        ? "border-[#2563EB] shadow-[0_12px_28px_-14px_rgba(37,99,235,0.28)] ring-2 ring-[#2563EB]"
                        : isOneTime && plan.price_cents <= 2000
                          ? "border-teal-500/70 ring-1 ring-teal-500/30"
                          : "border-slate-200"
                    }`}
                  >
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-1.5">
                        {isOneTime && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                            <Sparkles className="h-3 w-3" />
                            One-Time Pack &bull; Never Expires
                          </span>
                        )}
                        {plan.slug === "credit-pack-10" && (
                          <span className="inline-flex items-center rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">
                            Most Popular
                          </span>
                        )}
                        {isSelectedFromQuery && (
                          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-emerald-700 ring-1 ring-emerald-200">
                            Selected
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-bold text-[#0F172A]">{plan.name}</h2>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                          {plan.billing_interval.replace("_", " ")}
                        </span>
                      </div>
                      <div className="mt-2.5 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="max-w-full break-words text-[clamp(1.45rem,2.1vw,1.875rem)] leading-tight font-extrabold text-[#0F172A]">
                          {finalCents === 0 ? "Free" : formatDisplayPrice(finalCents)}
                        </span>
                        {hasDiscount && (
                          <span className="text-sm font-semibold text-slate-400 line-through">
                            {formatDisplayPrice(plan.price_cents)}
                          </span>
                        )}
                      </div>
                      {hasDiscount && appliedPromo && (
                        <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                          Saved {formatPrice(discountCents, plan.currency)} with {appliedPromo.code}
                        </div>
                      )}
                      {isEstimatedCurrency && finalCents > 0 && (
                        <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                          Billed as {formatPrice(finalCents, plan.currency)} USD
                        </div>
                      )}
                      <div className="mt-1 text-xs font-bold text-[#2563EB]">
                        +{plan.monthly_credits} credits &bull; up to {plan.max_session_minutes}{" "}
                        min/session
                      </div>
                      <ul className="mt-3.5 space-y-2 text-xs text-slate-600">
                        {(plan.features || []).map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      disabled={busySlug !== null}
                      onClick={() => handleCheckout(plan)}
                      className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#1D4ED8] disabled:opacity-60"
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      {busySlug === plan.slug
                        ? "Processing..."
                        : finalCents === 0 && hasDiscount
                          ? `Redeem ${plan.name} Free`
                          : `Activate ${plan.name}`}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      )}

      {/* Credit History */}
      {ledger.length > 0 && (
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-3.5">
            <h2 className="text-sm font-bold text-[#0F172A]">Credit History</h2>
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
                      row.amount >= 0 ? "text-emerald-700" : "text-slate-700"
                    }`}
                  >
                    {row.amount >= 0 ? `+${row.amount}` : row.amount} cr
                  </div>
                  <div className="text-[11px] text-slate-400">Balance: {row.balance_after}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </DashboardShell>
  );
}
