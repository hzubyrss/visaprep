"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Briefcase, Globe, Mic, Sparkles } from "lucide-react";
import { IsoCountryFlag } from "@/components/CountryFlag";
import { DashboardShell } from "@/components/DashboardShell";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";
import { apiFetch } from "@/lib/api";
import { isFreeDiagnosticEligible, useAuth } from "@/lib/auth-context";
import { ScoreTierBadge } from "@/lib/score-feedback";

interface SessionSummary {
  public_id: string;
  title: string;
  status: string;
  difficulty: string;
  actual_duration_seconds: number;
  created_at: string;
  category?: { slug: string; name: string };
  assessment?: { status: string; overall_score: number | null } | null;
}

export default function DashboardOverviewPage() {
  const { user, refreshUser } = useAuth();
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [navigatingLabel, setNavigatingLabel] = useState<string | null>(null);

  useEffect(() => {
    refreshUser();
    apiFetch<{ data: SessionSummary[] }>("/interviews")
      .then((res) => setSessions(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [refreshUser]);

  const completedCount = sessions.filter((s) => s.status === "completed").length;
  const firstName = user?.name?.split(" ")[0] || "Applicant";
  const freeDiagnosticUnlocked = !loading && isFreeDiagnosticEligible(user, completedCount);

  return (
    <DashboardShell>
      {navigatingLabel && <WorkspaceLoader overlay label={navigatingLabel} />}

      {/* Compact Top Greeting + High-Visibility Start CTA */}
      <div className="flex flex-col justify-between gap-3.5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
            Welcome back, {firstName}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Start a live AI visa mock interview or review recent feedback.
          </p>
        </div>

        <Link
          href={
            freeDiagnosticUnlocked
              ? "/dashboard/start?category=visa&diagnostic=1"
              : "/dashboard/start?category=visa"
          }
          onClick={() => setNavigatingLabel("Opening Visa Interview Setup...")}
          className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#1E40AF] px-6 py-3 text-sm font-extrabold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.55)] ring-1 ring-white/15 transition hover:brightness-105 active:scale-[0.98] sm:w-auto"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
            <Mic className="h-4 w-4" />
          </span>
          <span>
            {freeDiagnosticUnlocked ? "Start Free 3-Min Diagnostic" : "Start New Interview"}
          </span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {freeDiagnosticUnlocked && (
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[#99F6E4] bg-gradient-to-r from-[#F0FDFA] via-white to-[#EFF6FF] p-4 shadow-2xs sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D9488] text-white shadow-2xs">
              <Sparkles className="h-4.5 w-4.5" />
            </span>
            <div>
              <div className="text-sm font-extrabold text-[#0F172A]">
                1 Free 3-Minute Diagnostic Voice Round Unlocked
              </div>
              <p className="mt-0.5 text-xs leading-5 text-[#475569]">
                0 paid credits required &mdash; speak live with an AI consular officer (up to 3
                minutes / 4 exchanges) and receive your Readiness Score (/100), 4-Pillar Summary
                &amp; #1 Red Flag.
              </p>
            </div>
          </div>
          <Link
            href="/dashboard/start?category=visa&diagnostic=1"
            onClick={() => setNavigatingLabel("Launching Free 3-Min Diagnostic Setup...")}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0D9488] px-4 py-2 text-xs font-extrabold text-white shadow-2xs transition hover:bg-[#0F766E]"
          >
            <span>Launch Free Diagnostic</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Compact 3-Column Mini Stats Strip (Replaces 3 bulky stacked mobile cards) */}
      <div className="mt-4 grid grid-cols-3 divide-x divide-[#E2E8F0] rounded-2xl border border-[#DCE8F8] bg-white px-1.5 py-2.5 shadow-[0_6px_20px_-12px_rgba(37,99,235,0.14)] sm:px-4 sm:py-3.5">
        <Link
          href="/dashboard/billing"
          onClick={() => setNavigatingLabel("Loading Plans & Credits...")}
          className="group flex flex-col items-center justify-center px-2 text-center sm:items-start sm:px-3 sm:text-left"
        >
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B] sm:text-xs">
            Credits
          </span>
          <div className="mt-0.5 flex flex-wrap items-baseline justify-center gap-1.5 sm:justify-start">
            <span className="text-lg font-extrabold text-[#0F172A] sm:text-2xl">
              {user?.credit_balance ?? 0}
            </span>
            <span className="text-[11px] font-bold text-[#2563EB] group-hover:underline">
              Top up &rarr;
            </span>
          </div>
        </Link>

        <div className="flex flex-col items-center justify-center px-2 text-center sm:items-start sm:px-4 sm:text-left">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B] sm:text-xs">
            Completed
          </span>
          <div className="mt-0.5 flex flex-wrap items-baseline justify-center gap-1.5 sm:justify-start">
            <span className="text-lg font-extrabold text-[#0F172A] sm:text-2xl">
              {completedCount}
            </span>
            <span className="text-[11px] text-[#64748B]">{sessions.length} total</span>
          </div>
        </div>

        <Link
          href="/dashboard/billing"
          onClick={() => setNavigatingLabel("Loading Plans & Credits...")}
          className="flex flex-col items-center justify-center px-2 text-center sm:items-start sm:px-4 sm:text-left"
        >
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B] sm:text-xs">
            Plan
          </span>
          <div className="mt-0.5 truncate text-xs font-extrabold text-[#0F172A] sm:text-base">
            {user?.plan?.name || "Free"}
          </div>
          <span className="text-[10px] text-[#64748B] sm:text-[11px]">
            Up to {user?.plan?.max_session_minutes || 10}m
          </span>
        </Link>
      </div>

      {/* Primary Visa Interviews Hero Card (USA + UK + Canada + Airplane Artwork) + Secondary Tracks */}
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/dashboard/start?category=visa"
          onClick={() => setNavigatingLabel("Opening Visa Interview Setup...")}
          className="group overflow-hidden rounded-2xl border-2 border-[#93C5FD] bg-white shadow-[0_12px_30px_-14px_rgba(37,99,235,0.24)] transition hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-md md:col-span-2 lg:col-span-2"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFF6FF]">
            <img
              src="/images/dashboard-visa-usa-uk-canada.webp"
              alt="USA, UK & Canada Visa Interview Preparation"
              className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/50 to-transparent" />
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#2563EB] shadow-xs">
              <Globe className="h-3 w-3" /> Primary Visa Track
            </span>
            <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 shadow-xs">
              <IsoCountryFlag code="US" circular className="h-4 w-4" />
              <IsoCountryFlag code="GB" circular className="h-4 w-4" />
              <IsoCountryFlag code="CA" circular className="h-4 w-4" />
              <span className="pl-0.5 pr-1 text-[10px] font-extrabold text-[#0F172A]">+More</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
            <div className="min-w-0 flex-1">
              <h2 className="text-base font-extrabold text-[#0F172A] sm:text-lg">
                Visa Interviews
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Live AI consular simulation for US, UK, Canada, Australia &amp; Schengen.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3.5 py-2 text-xs font-extrabold text-[#2563EB] ring-1 ring-[#BFDBFE] transition group-hover:bg-[#2563EB] group-hover:text-white">
              Launch Visa Wizard
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>

        <Link
          href="/dashboard/start?category=job"
          onClick={() => setNavigatingLabel("Opening Job Interview Setup...")}
          className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-md"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src="/hero/practice-job-interview.jpg"
              alt="Job Interviews track preview"
              className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#0F172A] shadow-2xs">
              <Briefcase className="h-3 w-3" /> 10 Career Fields
            </span>
          </div>
          <div className="p-4">
            <h2 className="text-sm font-bold text-[#0F172A]">Job Interviews</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Software, Nursing, Finance, Sales &amp; STAR panels.
            </p>
            <div className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
              Browse Roles <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </div>
          </div>
        </Link>

        <Link
          href="/dashboard/start?category=academic"
          onClick={() => setNavigatingLabel("Opening Academic Interview Setup...")}
          className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-[#0D9488] hover:shadow-md"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src="/hero/practice-f1-student.jpg"
              alt="Academic Panels track preview"
              className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#0D9488] shadow-2xs">
              <Sparkles className="h-3 w-3" /> University Prep
            </span>
          </div>
          <div className="p-4">
            <h2 className="text-sm font-bold text-[#0F172A]">Academic Panels</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Admissions, scholarships &amp; university credibility.
            </p>
            <div className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488]">
              Start Academic <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Sessions */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5 sm:px-6">
          <h2 className="text-sm font-bold text-slate-900 sm:text-base">Recent Interviews</h2>
          <Link href="/dashboard/interviews" className="text-xs font-semibold text-blue-600 hover:underline">
            View all
          </Link>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-slate-500">Loading sessions...</div>
        ) : sessions.length === 0 ? (
          <div className="p-7 text-center">
            <p className="text-sm text-slate-600">You haven&apos;t practiced an interview yet.</p>
            <Link
              href="/dashboard/start?category=visa"
              onClick={() => setNavigatingLabel("Opening Visa Interview Setup...")}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1D4ED8]"
            >
              Start Your First Session
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {sessions.slice(0, 6).map((s) => {
              const targetHref =
                s.status === "completed"
                  ? `/dashboard/reports/${s.public_id}`
                  : `/interview/${s.public_id}`;
              return (
                <div
                  key={s.public_id}
                  className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900">{s.title}</div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {s.category?.name} &bull; {s.difficulty} &bull;{" "}
                      {Math.ceil(s.actual_duration_seconds / 60)}m
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {s.assessment?.overall_score != null && (
                      <ScoreTierBadge
                        score={Number(s.assessment.overall_score)}
                        showScore
                        size="xs"
                      />
                    )}
                    <Link
                      href={targetHref}
                      onClick={() =>
                        setNavigatingLabel(
                          s.status === "completed"
                            ? "Loading interview report..."
                            : "Opening live interview room..."
                        )
                      }
                      className="rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      {s.status === "completed" ? "Report" : "Resume"}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
