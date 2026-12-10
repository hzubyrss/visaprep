"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Copy, Download, Gift, Loader2, ShieldCheck, Smartphone } from "lucide-react";
import { apiFetch, ApiError } from "@/lib/api";
import { type ReferralAppId, savePendingReferral } from "@/lib/referral";

interface ResolvedReferralData {
  app_id: ReferralAppId;
  app_scope: "english_translator" | "visa_interview";
  app_name: string;
  code: string;
  enabled: boolean;
  referrer_reward_amount: number;
  referred_reward_amount: number;
  reward_unit: string;
  deep_link_url: string;
  web_url: string;
}

export function ReferralLandingClient({ rawCode }: { rawCode: string }) {
  const code = decodeURIComponent(rawCode || "").trim().toUpperCase();
  const [loading, setLoading] = useState(true);
  const [resolved, setResolved] = useState<ResolvedReferralData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!code) {
      const id = window.setTimeout(() => {
        setError("Missing referral code.");
        setLoading(false);
      }, 0);
      return () => window.clearTimeout(id);
    }

    let mounted = true;
    apiFetch<{ data: ResolvedReferralData }>(`/visaprep/referrals/resolve/${encodeURIComponent(code)}`)
      .then((res) => {
        if (!mounted) return;
        setResolved(res.data);
        savePendingReferral(res.data.code, "visaprep", "web_link");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err instanceof ApiError ? err.message : "This referral invite could not be verified.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [code]);

  const copyCode = async () => {
    if (!resolved) return;
    try {
      await navigator.clipboard.writeText(resolved.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard rejection
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-medium text-slate-700 shadow-sm">
          <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
          Validating your referral invite...
        </div>
      </div>
    );
  }

  if (error || !resolved) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <Gift className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">Invite Link Unavailable</h1>
          <p className="mt-2 text-sm text-slate-600">
            {error || "This referral code is invalid or expired."}
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Continue to Sign Up
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/downloads" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Download Mobile Apps
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const accentBg = "bg-[#1E3A8A] hover:bg-blue-950";
  const badgeColor = "bg-teal-50 text-teal-800 border-teal-200";
  const unitLabel = "bonus interview credit(s)";

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${badgeColor}`}>
            <Gift className="h-3.5 w-3.5" />
            {resolved.app_name} Invitation
          </span>
          <span className="text-xs font-medium text-slate-500">OTP Verified</span>
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
          Invite Friends. Earn Interview Credits.
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {resolved.enabled
            ? `Register in ${resolved.app_name} with OTP using code ${resolved.code}. After your first verified paid purchase, both of you receive ${resolved.referred_reward_amount} ${unitLabel}.`
            : `Your invite code ${resolved.code} for ${resolved.app_name} has been saved. Promotional referral rewards open once enabled by the administrator.`}
        </p>

        <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Referral Code
            </div>
            <div className="mt-0.5 font-mono text-lg font-bold tracking-wider text-slate-900">
              {resolved.code}
            </div>
          </div>
          <button
            type="button"
            onClick={copyCode}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy Code"}
          </button>
        </div>

        <div className="mt-6 space-y-3">
          <a
            href={resolved.deep_link_url}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition ${accentBg}`}
          >
            <Smartphone className="h-4 w-4" />
            Open {resolved.app_name} App
          </a>

          <Link
            href={`/register?ref=${encodeURIComponent(resolved.code)}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            Continue on visaprepai.com with OTP
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/downloads"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-transparent bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
          >
            <Download className="h-4 w-4" />
            Install {resolved.app_name} Android App
          </Link>
        </div>

        <div className="mt-6 flex items-start gap-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 text-xs leading-5 text-slate-600">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
          <span>
            If you install the mobile app fresh after opening this link, copy code{" "}
            <strong className="font-mono text-slate-900">{resolved.code}</strong> and enter it during OTP sign-up or inside{" "}
            <strong>Profile &rarr; Refer &amp; Earn</strong> before your first purchase.
          </span>
        </div>
      </div>
    </div>
  );
}
