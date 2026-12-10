"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Copy, Gift, Loader2, Share2, Sparkles } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { clearPendingReferral, loadPendingReferral, type ReferralAppId } from "@/lib/referral";

interface ReferralSummary {
  app_id: ReferralAppId;
  app_name: string;
  enabled: boolean;
  code: string;
  share_url: string;
  reward_unit: string;
  referrer_reward_amount: number;
  referred_reward_amount: number;
  successful_referrals: number;
  pending_referrals: number;
  pending_rewards_amount: number;
  total_earned: number;
  active_bonus_balance: number;
  max_monthly_referrals: number;
  reward_expiry_days: number | null;
  can_apply_code: boolean;
  referred_attribution: { code?: string; status: string } | null;
  how_it_works: string[];
  terms_text: string;
}

interface ReferralHistoryItem {
  id: string;
  referred_display_name: string;
  status: string;
  reward_amount: number;
  reward_unit: string;
  created_at: string | null;
}

export default function ReferralsDashboardPage() {
  const { user } = useAuth();
  const activeApp: ReferralAppId = "visaprep";
  const [summary, setSummary] = useState<ReferralSummary | null>(null);
  const [history, setHistory] = useState<ReferralHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<"code" | "link" | null>(null);
  const [manualCode, setManualCode] = useState("");
  const [applying, setApplying] = useState(false);
  const [applyFeedback, setApplyFeedback] = useState<string | null>(null);

  const fetchReferralData = useCallback(async (appId: ReferralAppId) => {
    const [meRes, histRes] = await Promise.all([
      apiFetch<{ data: ReferralSummary }>(`/${appId}/referrals/me`),
      apiFetch<{ data: ReferralHistoryItem[] }>(`/${appId}/referrals/history`),
    ]);
    return { me: meRes.data, hist: histRes.data || [] };
  }, []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    fetchReferralData(activeApp)
      .then(({ me, hist }) => {
        if (!active) return;
        setError(null);
        setSummary(me);
        setHistory(hist);
        const pending = loadPendingReferral(activeApp);
        if (pending?.code && me.can_apply_code) {
          setManualCode(pending.code);
        }
      })
      .catch((err) => {
        if (!active) return;
        setSummary(null);
        setError(err instanceof ApiError ? err.message : "Could not load referral details.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user, activeApp, fetchReferralData]);

  const handleCopy = async (kind: "code" | "link", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleShare = async () => {
    if (!summary) return;
    const text = `Join me on ${summary.app_name} with invite code ${summary.code}: ${summary.share_url}`;
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${summary.app_name} Invite`, text, url: summary.share_url });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopy("link", summary.share_url);
  };

  const handleApplyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode.trim()) return;
    setApplying(true);
    setApplyFeedback(null);
    try {
      const res = await apiFetch<{ message: string; summary: ReferralSummary }>(`/${activeApp}/referrals/attribute`, {
        method: "POST",
        body: JSON.stringify({ referral_code: manualCode.trim().toUpperCase(), source: "manual_code" }),
      });
      setSummary(res.summary);
      setApplyFeedback(res.message);
      clearPendingReferral(activeApp);
    } catch (err) {
      setApplyFeedback(err instanceof ApiError ? err.message : "Could not apply referral code.");
    } finally {
      setApplying(false);
    }
  };

  return (
    <DashboardShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Refer &amp; Earn</h1>
          <p className="mt-1 text-sm text-slate-600">
            Invite friends to VisaPrep AI and earn interview credits after their first verified purchase.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="mt-8 flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-12 text-sm text-slate-500">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading referral program...
        </div>
      ) : error || !summary ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
          {error || "No active membership found for this application referral scope."}
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {!summary.enabled && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
              The <strong>{summary.app_name}</strong> referral campaign is currently paused while awaiting administrator activation. You can still inspect your invite code and past referral ledger.
            </div>
          )}

          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  <Gift className="h-3.5 w-3.5" /> {summary.app_name}
                </span>
                <h2 className="mt-3 text-xl font-bold text-slate-900">
                  Invite Friends. Earn Interview Credits.
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  You earn <strong>{summary.referrer_reward_amount} {summary.reward_unit}</strong> and your friend receives{" "}
                  <strong>{summary.referred_reward_amount} {summary.reward_unit}</strong> after their first verified paid purchase.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                  <div className="text-[10px] font-semibold uppercase text-slate-500">Your Code</div>
                  <div className="font-mono text-base font-bold text-slate-900">{summary.code}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("code", summary.code)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copied === "code" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied === "code" ? "Copied Code" : "Copy Code"}
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-3 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Share Invite
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-medium text-slate-500">Successful Referrals</div>
              <div className="mt-2 text-2xl font-bold text-slate-900">{summary.successful_referrals}</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-medium text-slate-500">Pending Rewards</div>
              <div className="mt-2 text-2xl font-bold text-amber-600">
                {summary.pending_rewards_amount} <span className="text-sm font-normal">{summary.reward_unit}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-medium text-slate-500">Total Earned</div>
              <div className="mt-2 text-2xl font-bold text-emerald-600">
                {summary.total_earned} <span className="text-sm font-normal">{summary.reward_unit}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-medium text-slate-500">Active Bonus Balance</div>
              <div className="mt-2 text-2xl font-bold text-blue-600">
                {summary.active_bonus_balance} <span className="text-sm font-normal">{summary.reward_unit}</span>
              </div>
            </div>
          </div>

          {summary.can_apply_code && (
            <form onSubmit={handleApplyCode} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex-1">
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Have a friend&apos;s referral code?
                  </label>
                  <input
                    type="text"
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                    placeholder="VISAXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono text-sm uppercase outline-none focus:border-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  disabled={applying || !manualCode.trim()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
                >
                  <Sparkles className="h-4 w-4" />
                  {applying ? "Applying..." : "Apply Code"}
                </button>
              </div>
              {applyFeedback && <p className="mt-2 text-xs font-medium text-slate-700">{applyFeedback}</p>}
            </form>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-bold text-slate-900">Referral History</h3>
              {history.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">No invited friends have registered yet.</p>
              ) : (
                <div className="mt-4 divide-y divide-slate-100">
                  {history.map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-3 text-sm">
                      <div>
                        <div className="font-semibold text-slate-900">{item.referred_display_name}</div>
                        <div className="text-xs text-slate-500 capitalize">{item.status.replace("_", " ")}</div>
                      </div>
                      <div className="font-semibold text-slate-900">
                        {item.reward_amount > 0 ? `+${item.reward_amount} ${item.reward_unit}` : "—"}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-bold text-slate-900">How It Works &amp; Terms</h3>
              <ol className="mt-3 space-y-2 text-sm text-slate-600">
                {summary.how_it_works.map((stepText, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                      {idx + 1}
                    </span>
                    <span>{stepText}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
                {summary.terms_text}
              </p>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
