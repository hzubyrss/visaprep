import Link from "next/link";
import { ArrowRight, Check, Download, Mic, ShieldCheck, Smartphone } from "lucide-react";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";

const MOBILE_BULLETS = [
  "Full interview practice on mobile browsers & Android",
  "Realistic spoken feedback and clear rubric guidance",
  "All major visa tracks: US, Canada, UK & Schengen",
  "Shared credits & saved profiles via Email OTP",
];

export function MobilePracticeShowcase() {
  return (
    <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy & Verified Mobile CTAs (No Fake Store Badges) */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8]">
              <Smartphone className="h-3.5 w-3.5 text-[#2563EB]" />
              Mobile-Friendly Web &amp; Android APK
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-[36px] sm:leading-[1.15]">
              Practice on Mobile
            </h2>
            <p className="mt-4 text-base leading-7 text-[#64748B]">
              Take your visa preparation anywhere with our mobile-friendly web experience or signed
              Android APK—fast, simple, and synced to your account.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
              >
                Mobile Web App
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/downloads"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-bold text-[#0F172A] transition hover:bg-slate-50"
              >
                <Download className="h-4 w-4 text-[#0D9488]" />
                Android APK
              </Link>
            </div>
          </div>

          {/* Center Twin Clean HTML/CSS Phone Mockups */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 lg:col-span-5">
            {/* Phone 1: AI Interview Practice */}
            <div className="w-[165px] -rotate-2 rounded-[28px] border-[5px] border-[#0F172A] bg-white p-3 shadow-xl sm:w-[190px]">
              <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-slate-200" />
              <div className="scale-90 origin-left">
                <VisaPrepLogo size="sm" showSubtitle={false} href="" />
              </div>
              <div className="mt-2.5 overflow-hidden rounded-xl bg-slate-100">
                <img
                  src="/avatars/elena.jpg"
                  alt="Sample mobile AI interviewer preview"
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 text-center text-xs font-extrabold text-[#0F172A]">
                AI Interview Practice
              </div>
              <div className="mt-2.5 inline-flex w-full items-center justify-center gap-1 rounded-full bg-[#2563EB] px-3 py-2 text-[11px] font-bold text-white">
                <Mic className="h-3 w-3" />
                Start Practice
              </div>
            </div>

            {/* Phone 2: Readiness Feedback Progress */}
            <div className="mt-8 w-[165px] rotate-2 rounded-[28px] border-[5px] border-[#0F172A] bg-white p-3.5 shadow-xl sm:w-[190px]">
              <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-slate-200" />
              <div className="text-center text-xs font-extrabold text-[#0F172A]">
                Rubric Breakdown
              </div>
              <div className="my-4 flex flex-col items-center justify-center rounded-2xl bg-[#F8FAFC] p-3 ring-1 ring-[#E2E8F0]">
                <ShieldCheck className="h-7 w-7 text-[#0D9488]" />
                <div className="mt-1.5 text-sm font-extrabold text-[#0F172A]">Sample Report</div>
                <div className="text-[10px] font-semibold text-[#64748B]">Clarity &bull; Ties</div>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded-full bg-[#EFF6FF]">
                  <div className="h-2 w-4/5 rounded-full bg-[#0D9488]" />
                </div>
                <div className="h-2 w-full rounded-full bg-[#EFF6FF]">
                  <div className="h-2 w-3/4 rounded-full bg-[#2563EB]" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Benefits Checklist */}
          <div className="lg:col-span-3">
            <ul className="space-y-4">
              {MOBILE_BULLETS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#0F172A]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0FDFA] text-[#0D9488]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
