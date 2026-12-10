"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

const VISAPREP_APK_URL =
  process.env.NEXT_PUBLIC_APK_URL || `${SITE_URL}/downloads/visaprep-v1.6.0.apk`;

export function DownloadsClient() {
  const [copied, setCopied] = useState(false);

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
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-24 pb-12 sm:pt-28 sm:pb-14">
          <HeroBackgroundBackdrop />
          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#2563EB] hover:underline">Home</Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Android App (APK)</span>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white/95 px-3 py-1 text-xs font-semibold text-[#1E3A8A] shadow-2xs">
                  <Smartphone className="h-3.5 w-3.5 text-[#2563EB]" />
                  VisaPrep Mobile v1.6.0 (Android APK)
                </span>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                  Download VisaPrep AI Interview for Android
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Practice visa, job, and academic interviews hands-free anywhere with country-first
                  tap setups, realistic voice interviewers, and synced readiness reports.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Verified Signed APK v1.6.0
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="rounded-3xl border border-[#1E3A8A]/20 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
                Release v1.6.0 &bull; Android 9+
              </span>
              <span className="text-xs font-semibold text-slate-500">28.6 MB APK</span>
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
                "Dedicated Practice Tracks: Visa (US B1/B2, F-1, UK, Canada, Schengen), Job, Academic & Custom",
                "Smart profile reuse with quick tap selection for travel funding and home ties",
                "Male & female AI voice interviewers with natural turn-taking and audio checks",
                "11 verified languages synced with your web credits and readiness feedback reports",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={VISAPREP_APK_URL}
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] sm:w-auto"
              >
                <Download className="h-4 w-4" />
                Download VisaPrep v1.6.0 APK
              </a>
              <button
                type="button"
                onClick={copyUrl}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:w-auto"
              >
                {copied ? <Check className="h-4 w-4 text-[#0D9488]" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied APK Link" : "Copy Download URL"}
              </button>
            </div>

            <div className="mt-4 break-all rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-600">
              {VISAPREP_APK_URL}
            </div>
          </div>

          <div className="space-y-5 rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-7 lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <img
                src="/hero/visaprep-android-mockup.webp"
                alt="VisaPrep mobile voice interview wave interface on Android smartphone"
                width={1280}
                height={720}
                className="aspect-video w-full object-cover"
              />
            </div>

            <h3 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
              <ShieldCheck className="h-4.5 w-4.5 text-[#0D9488]" />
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
                <strong className="text-[#0F172A]">3. Sign in with Email OTP:</strong> Use the same Email
                OTP account as {SITE_DOMAIN}.
              </li>
            </ol>

            <div className="border-t border-slate-100 pt-4">
              <div className="text-xs font-semibold text-slate-500">Prefer practicing on desktop?</div>
              <Link
                href="/register"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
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
