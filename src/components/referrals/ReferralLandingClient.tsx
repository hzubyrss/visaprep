"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Copy,
  Gift,
  Globe,
  Languages,
  Loader2,
  Play,
  ShieldCheck,
} from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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
  const code = decodeURIComponent(rawCode || "")
    .trim()
    .toUpperCase();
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
    apiFetch<{ data: ResolvedReferralData }>(
      `/visaprep/referrals/resolve/${encodeURIComponent(code)}`
    )
      .then((res) => {
        if (!mounted) return;
        setResolved(res.data);
        savePendingReferral(res.data.code, "visaprep", "web_link");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(
          err instanceof ApiError ? err.message : "This referral invite could not be verified."
        );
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

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8"
      >
        {loading ? (
          <div className="flex items-center gap-3 rounded-2xl border border-[#DCE8F8] bg-white px-6 py-5 text-sm font-semibold text-slate-700 shadow-xs">
            <Loader2 className="h-4 w-4 animate-spin text-[#2563EB]" />
            Verifying your VisaPrepAI invitation...
          </div>
        ) : error || !resolved ? (
          <div className="w-full max-w-md rounded-3xl border border-[#E2E8F0] bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <Gift className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-xl font-extrabold text-[#0F172A]">
              Invitation Link Unavailable
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {error || "This referral code is invalid or no longer active."}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/register"
                rel="nofollow"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
              >
                Create Free Account
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/visa-interview"
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Explore Visa Preparation Tracks &rarr;
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid w-full items-center gap-8 rounded-[28px] border border-[#DCE8F8] bg-white p-7 shadow-[0_20px_50px_-16px_rgba(37,99,235,0.16)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold text-[#1D4ED8]">
                <Gift className="h-3.5 w-3.5 text-[#2563EB]" />
                Personal VisaPrepAI Invite
              </div>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[34px] lg:leading-[1.18]">
                Practice Real Visa Interviews with AI &mdash; Build Confidence Before Embassy Day
              </h1>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-[15px]">
                You&apos;ve been invited to join <strong>VisaPrepAI</strong>. Create your free
                account with Email OTP, save your destination &amp; visa profile, and practice
                realistic spoken follow-up questions across US B1/B2, F-1 Student, UK, Canada,
                Australia, and Schengen tracks.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <Globe className="h-4 w-4 text-[#2563EB]" />
                  <div className="mt-1.5 text-xs font-bold text-[#0F172A]">6+ Destinations</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    US, Canada, UK, AU &amp; Schengen
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <BarChart3 className="h-4 w-4 text-[#0D9488]" />
                  <div className="mt-1.5 text-xs font-bold text-[#0F172A]">4-Pillar Rubric</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Consistency, clarity &amp; home ties
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <Languages className="h-4 w-4 text-[#2563EB]" />
                  <div className="mt-1.5 text-xs font-bold text-[#0F172A]">11 Languages</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    English, Urdu, Hindi &amp; more
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#DBEAFE] bg-gradient-to-b from-[#EFF6FF]/75 to-white p-6 lg:col-span-5">
              <div className="flex items-center justify-between rounded-2xl border border-[#BFDBFE] bg-white px-4 py-3.5 shadow-2xs">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Applied Invite Code
                  </div>
                  <div className="mt-0.5 font-mono text-lg font-extrabold tracking-wider text-[#1D4ED8]">
                    {resolved.code}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyCode}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0F172A] transition hover:bg-slate-100"
                >
                  {copied ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="mt-5 space-y-3">
                <Link
                  href={`/register?ref=${encodeURIComponent(resolved.code)}`}
                  rel="nofollow"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] transition hover:bg-[#1D4ED8]"
                >
                  Accept Invite &amp; Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/demo"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#0F172A] transition hover:bg-slate-50"
                >
                  <Play className="h-3.5 w-3.5 text-[#2563EB]" />
                  Watch Sample AI Interview Demo
                </Link>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-2xl border border-[#E2E8F0] bg-white/85 p-3.5 text-[11px] leading-5 text-slate-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>
                  Your invite code <strong className="font-mono text-[#0F172A]">{resolved.code}</strong>{" "}
                  is saved automatically in your browser and linked when you register via 6-digit
                  Email OTP.
                </span>
              </div>
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
