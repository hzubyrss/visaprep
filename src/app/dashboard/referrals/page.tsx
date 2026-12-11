"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Banknote,
  Check,
  ChevronDown,
  Copy,
  DollarSign,
  ExternalLink,
  Gift,
  Link2,
  Loader2,
  Lock,
  Share2,
  Sparkles,
  Users,
} from "lucide-react";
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
  reward_type: string;
  reward_unit: string;
  currency: string;
  commission_percent: number;
  payout_threshold_cents: number;
  payout_threshold_dollars: number;
  total_signups: number;
  pending_commission_cents: number;
  total_commission_cents: number;
  available_commission_cents: number;
  pending_payout_cents: number;
  paid_out_cents: number;
  threshold_progress_percent: number;
  can_request_payout: boolean;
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
  reward_type?: string;
  reward_amount: number;
  commission_cents?: number;
  reward_unit: string;
  created_at: string | null;
}

interface ReferralPayoutItem {
  id: string;
  amount_cents: number;
  currency: string;
  payout_method: string;
  payout_details: string;
  status: string;
  paid_reference: string | null;
  admin_notes: string | null;
  processed_at: string | null;
  created_at: string | null;
}

function normalizeVisaPrepShareUrl(rawUrl: string, code: string): string {
  if (!rawUrl) {
    return `https://visaprepai.com/r/${encodeURIComponent(code)}`;
  }
  return rawUrl.replace(/https?:\/\/(www\.)?visaprep\.pk/i, "https://visaprepai.com");
}

function formatUsd(cents: number): string {
  return `$${(Number(cents || 0) / 100).toFixed(2)}`;
}

export default function ReferralsDashboardPage() {
  const { user } = useAuth();
  const activeApp: ReferralAppId = "visaprep";
  const [summary, setSummary] = useState<ReferralSummary | null>(null);
  const [history, setHistory] = useState<ReferralHistoryItem[]>([]);
  const [payouts, setPayouts] = useState<ReferralPayoutItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<"code" | "link" | null>(null);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const shareMenuRef = useRef<HTMLDivElement | null>(null);
  const [manualCode, setManualCode] = useState("");
  const [applying, setApplying] = useState(false);
  const [applyFeedback, setApplyFeedback] = useState<string | null>(null);

  const [payoutMethod, setPayoutMethod] = useState("bank_transfer");
  const [payoutDetails, setPayoutDetails] = useState("");
  const [submittingPayout, setSubmittingPayout] = useState(false);
  const [payoutFeedback, setPayoutFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const fetchReferralData = useCallback(async (appId: ReferralAppId) => {
    const [meRes, histRes, payRes] = await Promise.all([
      apiFetch<{ data: ReferralSummary }>(`/${appId}/referrals/me`),
      apiFetch<{ data: ReferralHistoryItem[] }>(`/${appId}/referrals/history`),
      apiFetch<{ data: ReferralPayoutItem[] }>(`/${appId}/referrals/payouts`),
    ]);
    const normalizedMe: ReferralSummary = {
      ...meRes.data,
      share_url: normalizeVisaPrepShareUrl(meRes.data.share_url, meRes.data.code),
    };
    return {
      me: normalizedMe,
      hist: histRes.data || [],
      pays: payRes.data || [],
    };
  }, []);

  const refreshData = useCallback(async () => {
    const { me, hist, pays } = await fetchReferralData(activeApp);
    setSummary(me);
    setHistory(hist);
    setPayouts(pays);
  }, [activeApp, fetchReferralData]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    fetchReferralData(activeApp)
      .then(({ me, hist, pays }) => {
        if (!active) return;
        setError(null);
        setSummary(me);
        setHistory(hist);
        setPayouts(pays);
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

  useEffect(() => {
    if (!shareMenuOpen) return;
    const handlePointerDown = (ev: MouseEvent) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(ev.target as Node)) {
        setShareMenuOpen(false);
      }
    };
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setShareMenuOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [shareMenuOpen]);

  const handleCopy = async (kind: "code" | "link", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleNativeShare = async () => {
    if (!summary) return;
    setShareMenuOpen(false);
    const text = `Practice real visa interviews with AI on VisaPrepAI. Join using my invite link:`;
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "VisaPrepAI Invite", text, url: summary.share_url });
        return;
      } catch {
        // User dismissed native share dialog
        return;
      }
    }
    await handleCopy("link", summary.share_url);
  };

  const openSocialShare = (platform: "whatsapp" | "facebook" | "linkedin" | "twitter" | "telegram") => {
    if (!summary) return;
    setShareMenuOpen(false);
    const encodedUrl = encodeURIComponent(summary.share_url);
    const inviteMsg = `Practice real US, UK, Canada & Australia visa interviews with AI on VisaPrepAI:`;
    const encodedMsg = encodeURIComponent(inviteMsg);
    const encodedFull = encodeURIComponent(`${inviteMsg} ${summary.share_url}`);

    const urls: Record<typeof platform, string> = {
      whatsapp: `https://api.whatsapp.com/send?text=${encodedFull}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodedMsg}&url=${encodedUrl}`,
      telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedMsg}`,
    };

    window.open(urls[platform], "_blank", "noopener,noreferrer,width=640,height=560");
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

  const handleRequestPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payoutDetails.trim()) return;
    setSubmittingPayout(true);
    setPayoutFeedback(null);
    try {
      const res = await apiFetch<{ message: string; summary: ReferralSummary }>(`/${activeApp}/referrals/payouts`, {
        method: "POST",
        body: JSON.stringify({
          payout_method: payoutMethod,
          payout_details: payoutDetails.trim(),
        }),
      });
      setSummary(res.summary);
      setPayoutDetails("");
      setPayoutFeedback({ type: "success", text: res.message });
      await refreshData();
    } catch (err) {
      setPayoutFeedback({
        type: "error",
        text: err instanceof ApiError ? err.message : "Unable to submit payout request.",
      });
    } finally {
      setSubmittingPayout(false);
    }
  };

  return (
    <DashboardShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Affiliate &amp; Referrals</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your referred signups, earn commission on verified purchases, and request payouts once you reach the threshold.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="mt-8 flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-12 text-sm text-slate-500">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading affiliate &amp; referral stats...
        </div>
      ) : error || !summary ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
          {error || "No active membership found for this application referral scope."}
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {!summary.enabled && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
              The <strong>{summary.app_name}</strong> referral campaign is currently paused while awaiting administrator activation. You can still inspect your invite code and past ledger.
            </div>
          )}

          {/* Top Share Hero */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                  <Gift className="h-3.5 w-3.5" /> {summary.commission_percent}% Partner Commission
                </span>
                <h2 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900">
                  Earn {summary.commission_percent}% on Every Qualified Referral
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Share your personal invite link below. Request a payout anytime your available
                  commission reaches <strong>{formatUsd(summary.payout_threshold_cents)}</strong>.
                </p>
              </div>

              {/* Compact Unified Code Pill (never wraps awkwardly) */}
              <div className="flex shrink-0 items-center justify-between gap-3 self-start rounded-2xl border border-[#DBEAFE] bg-[#F8FBFF] px-4 py-2.5">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Your Code
                  </div>
                  <div className="font-mono text-base font-extrabold tracking-wider text-[#0F172A]">
                    {summary.code}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("code", summary.code)}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs font-bold text-slate-700 shadow-2xs transition hover:border-[#2563EB]/50 hover:text-[#2563EB]"
                >
                  {copied === "code" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Clean Single-Row Referral Link & Aligned Share Controls */}
            <div className="mt-5 flex flex-col gap-2.5 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
              <div className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5">
                <Link2 className="h-4 w-4 shrink-0 text-[#2563EB]" />
                <span className="truncate font-mono text-xs font-semibold text-slate-800 select-all sm:text-sm">
                  {summary.share_url}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy("link", summary.share_url)}
                  className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-slate-700 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50 sm:flex-none"
                >
                  {copied === "link" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>

                <div ref={shareMenuRef} className="relative flex-1 sm:flex-none">
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={shareMenuOpen}
                    onClick={() => setShareMenuOpen((prev) => !prev)}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#2563EB] px-5 text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition hover:bg-[#1D4ED8]"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Share Link</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        shareMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {shareMenuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 z-30 mt-2 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.22)]"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => openSocialShare("whatsapp")}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#0F172A]"
                      >
                        <span>Share on WhatsApp</span>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => openSocialShare("facebook")}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#0F172A]"
                      >
                        <span>Share on Facebook</span>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => openSocialShare("linkedin")}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#0F172A]"
                      >
                        <span>Share on LinkedIn</span>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => openSocialShare("twitter")}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#0F172A]"
                      >
                        <span>Share on X (Twitter)</span>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => openSocialShare("telegram")}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#0F172A]"
                      >
                        <span>Share on Telegram</span>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                      </button>
                      {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleNativeShare}
                          className="mt-1 flex w-full cursor-pointer items-center justify-between border-t border-slate-100 px-3 pt-2.5 pb-2 text-left text-xs font-semibold text-[#2563EB] transition hover:bg-blue-50/60"
                        >
                          <span>More Device Options&hellip;</span>
                          <Share2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Signups Tracked</span>
                <Users className="h-4 w-4 text-slate-400" />
              </div>
              <div className="mt-2 text-2xl font-bold text-slate-900">{summary.total_signups}</div>
              <div className="mt-1 text-xs text-slate-500">
                {summary.successful_referrals} paid • {summary.pending_referrals} pending
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Available for Payout</span>
                <DollarSign className="h-4 w-4 text-blue-600" />
              </div>
              <div className="mt-2 text-2xl font-bold text-blue-600">
                {formatUsd(summary.available_commission_cents)}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Threshold: {formatUsd(summary.payout_threshold_cents)}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Total Earned</span>
                <Banknote className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 text-2xl font-bold text-emerald-600">
                {formatUsd(summary.total_commission_cents)}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Pending hold: {formatUsd(summary.pending_commission_cents)}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Paid Out</span>
                <Check className="h-4 w-4 text-teal-600" />
              </div>
              <div className="mt-2 text-2xl font-bold text-slate-900">
                {formatUsd(summary.paid_out_cents)}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                In payout queue: {formatUsd(summary.pending_payout_cents)}
              </div>
            </div>
          </div>

          {/* Payout Threshold Progress + Request Payout */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-bold text-slate-900">Commission Payout</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Progress toward {formatUsd(summary.payout_threshold_cents)} minimum payout threshold:{" "}
                  <strong className="text-slate-900">{summary.threshold_progress_percent}%</strong>
                </p>
              </div>
              <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {formatUsd(summary.available_commission_cents)} / {formatUsd(summary.payout_threshold_cents)}
              </span>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${summary.threshold_progress_percent}%` }}
              />
            </div>

            <form onSubmit={handleRequestPayout} className="mt-5 grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-slate-600">Payout Method</label>
                <select
                  value={payoutMethod}
                  onChange={(e) => setPayoutMethod(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                >
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="payoneer">Payoneer</option>
                  <option value="wise">Wise</option>
                  <option value="paypal">PayPal</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="sm:col-span-6">
                <label className="block text-xs font-semibold text-slate-600">Account / Payout Email or IBAN</label>
                <input
                  type="text"
                  value={payoutDetails}
                  onChange={(e) => setPayoutDetails(e.target.value)}
                  placeholder="Enter your payout account email, IBAN, or bank details"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-600"
                />
              </div>
              <div className="flex items-end sm:col-span-3">
                <button
                  type="submit"
                  disabled={!summary.can_request_payout || submittingPayout || !payoutDetails.trim()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {submittingPayout ? <Loader2 className="h-4 w-4 animate-spin" /> : <Banknote className="h-4 w-4" />}
                  Request Payout
                </button>
              </div>
            </form>

            {!summary.can_request_payout && (
              <p className="mt-2 text-xs text-slate-500">
                Payout request unlocks once your available balance reaches{" "}
                <strong>{formatUsd(summary.payout_threshold_cents)}</strong>.
              </p>
            )}
            {payoutFeedback && (
              <p
                className={`mt-2 text-xs font-medium ${
                  payoutFeedback.type === "success" ? "text-emerald-700" : "text-rose-600"
                }`}
              >
                {payoutFeedback.text}
              </p>
            )}
          </div>

          {summary.can_apply_code && (
            <form onSubmit={handleApplyCode} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex-1">
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Have a partner&apos;s referral code?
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

          {/* Anonymous Signups & Payout History */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">Referred Signups &amp; Commissions</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                  <Lock className="h-3 w-3" /> Names &amp; Emails Hidden
                </span>
              </div>
              {history.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">No referred signups tracked yet.</p>
              ) : (
                <div className="mt-4 divide-y divide-slate-100">
                  {history.map((item) => {
                    const earnedCents = item.commission_cents ?? item.reward_amount ?? 0;
                    return (
                      <div key={item.id} className="flex items-center justify-between py-3 text-sm">
                        <div>
                          <div className="font-semibold text-slate-900">{item.referred_display_name}</div>
                          <div className="text-xs text-slate-500 capitalize">
                            {item.status.replace(/_/g, " ")}
                            {item.created_at ? ` • ${new Date(item.created_at).toLocaleDateString()}` : ""}
                          </div>
                        </div>
                        <div className="font-semibold text-emerald-700">
                          {earnedCents > 0 ? `+${formatUsd(earnedCents)}` : "Signed Up"}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-bold text-slate-900">Payout Requests</h3>
              {payouts.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">
                  No payout requests yet. Requests appear here once your balance reaches {formatUsd(summary.payout_threshold_cents)}.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-slate-100">
                  {payouts.map((p) => (
                    <div key={p.id} className="flex items-center justify-between py-3 text-sm">
                      <div>
                        <div className="font-semibold capitalize text-slate-900">
                          {p.payout_method.replace(/_/g, " ")} • {formatUsd(p.amount_cents)}
                        </div>
                        <div className="text-xs text-slate-500">
                          {p.paid_reference ? `Ref: ${p.paid_reference}` : p.payout_details}
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          p.status === "paid"
                            ? "bg-emerald-50 text-emerald-700"
                            : p.status === "rejected"
                              ? "bg-rose-50 text-rose-700"
                              : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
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
      )}
    </DashboardShell>
  );
}
