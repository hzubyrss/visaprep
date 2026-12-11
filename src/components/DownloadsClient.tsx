"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Smartphone } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_DOMAIN } from "@/lib/site";

export function DownloadsClient() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#2563EB] hover:underline">Home</Link>
          <span className="text-slate-300">/</span>
          <span className="font-semibold text-[#0F172A]">Mobile Access</span>
        </nav>

        <div className="rounded-3xl border border-[#DBEAFE] bg-white p-7 shadow-2xs sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold text-[#1D4ED8]">
            <Smartphone className="h-3.5 w-3.5" />
            Mobile Web Live &bull; Google Play In Review
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Practice Visa Interviews on Any Phone Today
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Our native Android release (<strong>VisaPrep AI Interview v1.7.0</strong>) is currently
            completing Google Play Console verification. You can use the full mobile-responsive web
            simulator on <strong>{SITE_DOMAIN}</strong> right now in Chrome or Safari—your Email OTP
            account, credits, and readiness reports will sync automatically when the Play Store app
            launches.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Works directly in mobile Chrome, Safari, and Edge—no sideloading needed",
              "US B1/B2, US F-1, UK, Canada, Australia & Schengen voice simulations",
              "11 supported practice languages with instant readiness rubrics",
              "Same Email OTP account & credit balance across desktop and mobile",
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs leading-5 text-slate-700 sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
            >
              Start on Mobile Web
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-bold text-[#0F172A] transition hover:bg-slate-50"
            >
              Watch Sample Walkthroughs
            </Link>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
            <span>
              We never distribute unverified third-party APK links. Official Android installs will be
              delivered through Google Play.
            </span>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
