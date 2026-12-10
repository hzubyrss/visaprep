"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { API_BASE_URL } from "@/lib/api";
import { SITE_DOMAIN } from "@/lib/site";

type HealthState = {
  checking: boolean;
  ok: boolean;
  geminiConfigured: boolean;
};

const VISAPREP_APK_URL =
  process.env.NEXT_PUBLIC_APK_URL || "https://backend.duasbyfk.pk/downloads/visaprep-v1.6.0.apk";

function formatBytes(raw: string | null): string | null {
  if (!raw) return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return null;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

export function DownloadsClient() {
  const apiRoot = (API_BASE_URL || "").replace(/\/api\/v1\/?$/, "").replace(/\/+$/, "");
  const [copied, setCopied] = useState(false);
  const [apkSize, setApkSize] = useState<string | null>("28.6 MB");
  const [health, setHealth] = useState<HealthState>({
    checking: true,
    ok: false,
    geminiConfigured: false,
  });

  useEffect(() => {
    let active = true;

    fetch(`${apiRoot}/api/v1/health`, { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((json) => {
        if (!active) return;
        setHealth({
          checking: false,
          ok: json?.status === "ok",
          geminiConfigured: Boolean(json?.gemini_live_configured),
        });
      })
      .catch(() => {
        if (active) setHealth({ checking: false, ok: false, geminiConfigured: false });
      });

    fetch(VISAPREP_APK_URL, { method: "HEAD" })
      .then((r) => {
        if (!active || !r.ok) return;
        const size = formatBytes(r.headers.get("content-length"));
        if (size) setApkSize(size);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [apiRoot]);

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(VISAPREP_APK_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A8A]/10 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
              <Smartphone className="h-3.5 w-3.5" />
              VisaPrep Mobile v1.6.0 (Android APK)
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Download VisaPrep AI Interview for Android
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Practice visa, job, and academic interviews hands-free anywhere with country-first
              and career-ready tap setups, animated voice interviewers, and instant readiness reports.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              health.ok
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-slate-200 bg-slate-50 text-slate-600"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                health.ok ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            {health.checking
              ? "Checking API health..."
              : health.ok
              ? `Live Backend Ready${health.geminiConfigured ? " • Gemini Live Active" : ""}`
              : "Direct APK Download Ready"}
          </div>
        </div>

        <section className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="rounded-3xl border border-[#1E3A8A]/20 bg-[#F8FAFC] p-8 lg:col-span-3">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#1E3A8A] px-3 py-1 text-xs font-semibold text-white">
                Release v1.6.0 &bull; Build 7
              </span>
              {apkSize && (
                <span className="text-xs font-semibold text-slate-500">{apkSize} APK</span>
              )}
            </div>

            <h2 className="mt-4 text-2xl font-bold text-[#0F172A]">
              VisaPrep AI Interview — Android Release
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Signed release APK for Android devices. Uses the same VisaPrep account, credits, and
              interview reports as {SITE_DOMAIN}.
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {[
                "Multi-category Practice Hub: Visa (B1/B2, F-1, UK, Canada), Job, Academic & General",
                "Smart saved-info reuse per interview type with single-select funding & Other fallback",
                "2-column AI interviewer grid (Marcus, Daniel, Maya, Elena) & animated live stage",
                "Instant mic permission-to-start flow, 11 languages, and keep-screen-on awake lock",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={VISAPREP_APK_URL}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A8A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#172E6E]"
              >
                <Download className="h-4 w-4" />
                Download VisaPrep v1.6.0 APK
              </a>
              <button
                type="button"
                onClick={copyUrl}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {copied ? <Check className="h-4 w-4 text-[#0F766E]" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied APK Link" : "Copy Download URL"}
              </button>
            </div>

            <div className="mt-4 break-all rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-600">
              {VISAPREP_APK_URL}
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-[#E2E8F0] bg-white p-7 lg:col-span-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
              <ShieldCheck className="h-4.5 w-4.5 text-[#0F766E]" />
              Quick Install Steps
            </h3>
            <ol className="space-y-3 text-sm text-slate-600">
              <li>
                <strong className="text-[#0F172A]">1. Download APK:</strong> Tap the download button on
                your Android device.
              </li>
              <li>
                <strong className="text-[#0F172A]">2. Allow Browser Install:</strong> If Android asks,
                enable &ldquo;Install unknown apps&rdquo; for your browser.
              </li>
              <li>
                <strong className="text-[#0F172A]">3. Sign in with OTP:</strong> Use the same Email or
                Mobile OTP account as {SITE_DOMAIN}.
              </li>
            </ol>

            <div className="border-t border-slate-100 pt-4">
              <div className="text-xs font-semibold text-slate-500">Prefer practicing on desktop?</div>
              <Link
                href="/register"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:underline"
              >
                Launch VisaPrep Web Simulator &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
