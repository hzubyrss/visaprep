"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, CreditCard, Globe, Loader2, RefreshCw } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { type SupportedCurrency, useCurrency } from "@/lib/currency-context";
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

  const handleCheckout = async (plan: CatalogPlan) => {
    setBusySlug(plan.slug);
    setNotice(null);
    setError(null);
    try {
      const idemKey = `chk_${plan.slug}_${crypto.randomUUID()}`;
      const res = await apiFetch<{
        data: { checkout_url: string | null; mode: string };
        credit_balance?: number;
      }>("/billing/checkout", {
        method: "POST",
        headers: { "Idempotency-Key": idemKey },
        body: JSON.stringify({ plan_slug: plan.slug, idempotency_key: idemKey }),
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
            Active Plan: <strong>{user?.plan?.name || "Free Practice"}</strong> &bull; Interview Credits:{" "}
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
        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-[#1E3A8A]" />
          Loading VisaPrep plans...
        </div>
      ) : (
        <section className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#1E3A8A]" />
              <h2 className="text-base font-bold text-[#0F172A]">
                VisaPrep — Interview Subscriptions &amp; Credit Packs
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
          {isEstimatedCurrency && (
            <p className="mt-2 rounded-xl border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs text-blue-900">
              {currency} values are display estimates only. Checkout is billed in USD.
            </p>
          )}
          <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visaPlans
              .filter((p) => p.price_cents > 0)
              .map((plan) => (
                <div
                  key={plan.slug}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-6 ${
                    plan.is_featured
                      ? "border-[#1E3A8A] ring-1 ring-[#1E3A8A]"
                      : "border-slate-200"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-[#0F172A]">{plan.name}</h3>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-slate-600">
                        {plan.billing_interval.replace("_", " ")}
                      </span>
                    </div>
                    <div className="mt-3 text-3xl font-bold text-[#0F172A]">
                      {formatDisplayPrice(plan.price_cents)}
                    </div>
                    {isEstimatedCurrency && (
                      <div className="text-[11px] font-medium text-slate-500">
                        Billed as {formatPrice(plan.price_cents, plan.currency)} USD
                      </div>
                    )}
                    <div className="text-xs font-semibold text-[#1E3A8A]">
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
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#172E6E] disabled:opacity-60"
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    {busySlug === plan.slug ? "Processing..." : `Activate ${plan.name}`}
                  </button>
                </div>
              ))}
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
