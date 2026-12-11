"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, CheckCircle2, CreditCard, Globe, RefreshCw, ShieldCheck, Sparkles, Tag, X } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { type SupportedCurrency, useCurrency } from "@/lib/currency-context";
import { trackBeginCheckout, trackPromoApplied } from "@/lib/analytics";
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

interface AppliedPromo {
  code: string;
  discount_type: "percentage" | "fixed_cents";
  discount_value: number;
  min_amount_cents: number;
  applicable_plan_slugs: string[];
  description?: string | null;
}

function computePlanDiscountCents(plan: CatalogPlan, promo: AppliedPromo | null): number {
  if (!promo || plan.price_cents <= 0) return 0;
  if (
    promo.applicable_plan_slugs.length > 0 &&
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
  const [promoInput, setPromoInput] = useState("");
  const [promoBusy, setPromoBusy] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [appliedPromo, setAppliedPromo] = useState<AppliedPromo | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchCatalog = useCallback(async () => {
    const [visaRes, credRes] = await Promise.all([
      apiFetch<{ data: CatalogPlan[] }>("/plans?app_scope=visa_interview"),
      apiFetch<{ balance: number; ledger: LedgerEntry[] }>("/credits").catch(() => ({
        balance: user?.credit_balance ?? 0,
        ledger: [],
      })),
    ]);
    return {
      plans: visaRes.data || [],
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

  const validatePromoCode = useCallback(async (rawCode: string) => {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) {
      setPromoError("Enter a discount code first.");
      return;
    }

    setPromoBusy(true);
    setPromoError(null);
    try {
      const res = await apiFetch<{ data: AppliedPromo }>("/billing/validate-discount", {
        method: "POST",
        body: JSON.stringify({ code: cleaned }),
      });
      setAppliedPromo(res.data);
      setPromoInput(res.data.code);
      trackPromoApplied(res.data.code, res.data.discount_type, res.data.discount_value);
    } catch (err) {
      setAppliedPromo(null);
      setPromoError(err instanceof Error ? err.message : "Invalid discount code.");
    } finally {
      setPromoBusy(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const urlPromo = (params.get("promo") || params.get("discount") || params.get("code") || "").trim().toUpperCase();
    if (urlPromo) {
      setPromoInput(urlPromo);
      void validatePromoCode(urlPromo);
    }
  }, [validatePromoCode]);

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    await validatePromoCode(promoInput);
  };

  const handleCheckout = async (plan: CatalogPlan) => {
    setBusySlug(plan.slug);
    setNotice(null);
    setError(null);
    try {
      const idemKey = `chk_${plan.slug}_${crypto.randomUUID()}`;
      const planDiscount = computePlanDiscountCents(plan, appliedPromo);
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
          ...(appliedPromo && planDiscount > 0 ? { discount_code: appliedPromo.code } : {}),
          ...(utmAttribution ? { attribution: utmAttribution } : {}),
        }),
      });

      if (res.data?.checkout_url) {
        window.location.assign(res.data.checkout_url);
        return;
      }

      setNotice(
        `Activated ${plan.name} (${res.data?.mode || "server"} billing). Your credits have been refreshed.`
      );
      await Promise.all([loadData(), refreshUser()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed.");
    } finally {
      setBusySlug(null);
    }
  };

  return (
    <DashboardShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Subscriptions &amp; Credits</h1>
          <p className="mt-1 text-sm text-slate-600">
            Active Plan: <strong>{user?.plan?.name || "Free Account"}</strong> &bull; Interview Credits:{" "}
            <strong>{balance}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={loadData}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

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
        <WorkspaceLoader label="Loading VisaPrep plans &amp; packages..." />
      ) : (
        <section className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#1E3A8A]" />
              <h2 className="text-base font-bold text-[#0F172A]">
                VisaPrep &mdash; Interview Subscriptions &amp; Credit Packs
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-slate-500">Display:</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
                aria-label="Billing display currency"
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-[#0F172A]"
              >
                <option value="USD">USD ($)</option>
                <option value="PKR">PKR (₨ est.)</option>
                <option value="INR">INR (₹ est.)</option>
              </select>
            </div>
          </div>

          {/* Discount / Promo Code Bar */}
          <form
            onSubmit={handleApplyPromo}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE8F8] bg-white px-4 py-3 shadow-2xs"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <Tag className="h-4 w-4" />
              </span>
              <div>
                <div>Have a Discount Code?</div>
                <div className="font-normal text-[#64748B]">
                  Apply an admin or partner code before checkout.
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:flex-initial">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value.toUpperCase());
                  if (promoError) setPromoError(null);
                }}
                placeholder="Enter code (e.g. VISA20)"
                aria-label="Discount code"
                className="min-w-[180px] rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
              />
              <button
                type="submit"
                disabled={promoBusy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1D4ED8] disabled:opacity-60"
              >
                {promoBusy ? "Checking..." : "Apply"}
              </button>
              {appliedPromo && (
                <button
                  type="button"
                  onClick={() => {
                    setAppliedPromo(null);
                    setPromoInput("");
                    setPromoError(null);
                  }}
                  title="Remove discount code"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>

            {promoError && (
              <div className="w-full rounded-xl bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700">
                {promoError}
              </div>
            )}
            {appliedPromo && (
              <div className="flex w-full items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Code <strong>{appliedPromo.code}</strong> applied:{" "}
                  {appliedPromo.discount_type === "percentage"
                    ? `${appliedPromo.discount_value}% OFF`
                    : `${formatPrice(appliedPromo.discount_value, "USD")} OFF`}
                  {appliedPromo.description ? ` — ${appliedPromo.description}` : ""}
                </span>
              </div>
            )}
          </form>

          {isEstimatedCurrency && (
            <p className="mt-3 rounded-xl border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs text-blue-900">
              {currency} values are display estimates only. Checkout is billed in USD.
            </p>
          )}

          {/* South Asia & International Debit Card Checkout Tip */}
          <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-teal-200/80 bg-teal-50/60 px-3.5 py-2.5 text-xs text-slate-700">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
            <div>
              <strong className="text-[#0F172A]">Smooth Debit &amp; Virtual Card Checkout:</strong>{" "}
              Using a debit or virtual card (including SadaPay, NayaPay, Meezan, HBL, UBL, HDFC, ICICI, or SBI)? Make sure{" "}
              <strong>International / E-Commerce Transactions</strong> is switched ON in your banking app.{" "}
              <span className="font-semibold text-[#0F766E]">
                One-time Credit Packs clear instantly via 3D-Secure with zero recurring monthly auto-debit.
              </span>
            </div>
          </div>

          <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visaPlans
              .filter((p) => p.price_cents > 0)
              .map((plan) => {
                const discountCents = computePlanDiscountCents(plan, appliedPromo);
                const finalCents = Math.max(0, plan.price_cents - discountCents);
                const hasDiscount = discountCents > 0;
                const isOneTime = plan.billing_interval === "one_time";
                return (
                  <div
                    key={plan.slug}
                    className={`flex flex-col justify-between rounded-2xl border bg-white p-6 ${
                      plan.is_featured
                        ? "border-[#2563EB] ring-1 ring-[#2563EB]"
                        : isOneTime && plan.price_cents <= 2000
                        ? "border-teal-500/70 ring-1 ring-teal-500/30"
                        : "border-slate-200"
                    }`}
                  >
                    <div>
                      {isOneTime && (
                        <div className="mb-2.5 inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                          <Sparkles className="h-3 w-3" />
                          No Monthly Auto-Renewal &bull; Credits Never Expire
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-[#0F172A]">{plan.name}</h3>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-slate-600">
                          {plan.billing_interval.replace("_", " ")}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-baseline gap-2">
                        <span className="text-3xl font-bold text-[#0F172A]">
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
                          Promo {appliedPromo.code} saved {formatPrice(discountCents, plan.currency)}
                        </div>
                      )}
                      {isEstimatedCurrency && finalCents > 0 && (
                        <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                          Billed as {formatPrice(finalCents, plan.currency)} USD
                        </div>
                      )}
                      <div className="mt-1 text-xs font-semibold text-[#2563EB]">
                        +{plan.monthly_credits} credits &bull; up to {plan.max_session_minutes}{" "}
                        min/session
                      </div>
                      <ul className="mt-4 space-y-2 text-xs text-slate-600">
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
                      className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1D4ED8] disabled:opacity-60"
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

      {/* Immutable Credit Ledger */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-bold text-[#0F172A]">Immutable Credit Ledger</h2>
          <p className="text-xs text-slate-500">
            Every grant, purchase, reservation, and refund is recorded permanently with idempotency
            protection.
          </p>
        </div>
        <div className="divide-y divide-slate-100">
          {ledger.length === 0 ? (
            <div className="p-6 text-sm text-slate-500">No ledger activity yet.</div>
          ) : (
            ledger.map((row) => (
              <div
                key={row.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-3.5 text-sm"
              >
                <div>
                  <div className="font-medium text-slate-900">{row.description}</div>
                  <div className="text-xs text-slate-500">
                    {row.entry_type} &bull; {new Date(row.created_at).toLocaleString()}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`font-bold ${
                      row.amount >= 0 ? "text-emerald-700" : "text-slate-700"
                    }`}
                  >
                    {row.amount >= 0 ? `+${row.amount}` : row.amount} cr
                  </div>
                  <div className="text-xs text-slate-400">Balance: {row.balance_after}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </DashboardShell>
  );
}
