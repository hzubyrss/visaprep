"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Globe, GraduationCap, MessageSquare, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { InteractiveInterviewDemo } from "@/components/InteractiveInterviewDemo";
import { useAuth } from "@/lib/auth-context";

export function DemoClient() {
  const { user } = useAuth();

  const linkFor = (dest: string) =>
    user ? dest : `/login?next=${encodeURIComponent(dest)}`;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A]/10 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Interactive &amp; Recorded VisaPrep Demonstrations
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Watch Realistic Voice Interviews &amp; Try a Live Preview
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Explore real subtitled Visa &amp; Job walkthroughs, test an interactive sample interview
            before creating an account, or upgrade anytime for full live practice.
          </p>
        </div>

        <div className="mt-10">
          <InteractiveInterviewDemo showVideos />
        </div>

        <section className="mt-14 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-10">
          <h2 className="text-2xl font-bold text-[#0F172A]">
            Jump Directly Into a Full Interview Track
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Sign in instantly with a 6-digit Email verification code — save your applicant profile and
            upgrade whenever you&apos;re ready to run live interviews.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              href={linkFor("/dashboard/start?category=visa&visa=b1-b2")}
              className="flex items-center justify-between rounded-2xl bg-[#1E3A8A] p-6 text-left text-white shadow-sm transition hover:bg-[#172E6E]"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-blue-200">
                  <Globe className="h-3.5 w-3.5" /> Most Popular
                </div>
                <div className="mt-1.5 text-lg font-bold">US B1/B2 &amp; Consular Visas</div>
                <div className="mt-1 text-xs text-blue-100">
                  6-step country setup + tap profile
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </Link>

            <Link
              href={linkFor("/dashboard/start?category=visa&visa=f1")}
              className="flex items-center justify-between rounded-2xl bg-[#0F766E] p-6 text-left text-white shadow-sm transition hover:bg-[#0D5F58]"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal-100">
                  <GraduationCap className="h-3.5 w-3.5" /> Student Credibility
                </div>
                <div className="mt-1.5 text-lg font-bold">US F-1, UK &amp; Canada Study</div>
                <div className="mt-1 text-xs text-teal-50">
                  University rationale, funding &amp; career ties
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </Link>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Link
              href={linkFor("/dashboard/start?category=job")}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-[#1E3A8A]" />
                Job Interviews
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>

            <Link
              href={linkFor("/dashboard/start?category=academic")}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[#0F766E]" />
                Academic Panels
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>

            <Link
              href={linkFor("/dashboard/custom")}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-slate-700" />
                Custom Studio
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
