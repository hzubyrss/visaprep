"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Briefcase, CreditCard, Globe, Mic, Sparkles } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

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

  useEffect(() => {
    refreshUser();
    apiFetch<{ data: SessionSummary[] }>("/interviews")
      .then((res) => setSessions(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [refreshUser]);

  const completedCount = sessions.filter((s) => s.status === "completed").length;

  return (
    <DashboardShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {user?.name?.split(" ")[0]}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Choose an interview track or pick up where your last session left off.
          </p>
        </div>
        <Link
          href="/dashboard/start"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)] transition hover:bg-[#1D4ED8]"
        >
          <Mic className="h-4 w-4" />
          Start New Interview
        </Link>
      </div>

      {/* KPI Row */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#DCE8F8] bg-white p-5 shadow-[0_10px_28px_-14px_rgba(37,99,235,0.12)]">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>Credit Balance</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-2xs">
              <CreditCard className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#0F172A]">
            {user?.credit_balance ?? 0}
          </div>
          <Link href="/dashboard/billing" className="mt-2 inline-block text-xs font-bold text-[#2563EB] hover:underline">
            Manage plan &amp; credits &rarr;
          </Link>
        </div>

        <div className="rounded-2xl border border-[#DCE8F8] bg-white p-5 shadow-[0_10px_28px_-14px_rgba(37,99,235,0.12)]">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>Completed Practice Sessions</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D9488] to-[#0F766E] text-white shadow-2xs">
              <Mic className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#0F172A]">{completedCount}</div>
          <div className="mt-2 text-xs text-[#64748B]">
            Total started: {sessions.length}
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCE8F8] bg-white p-5 shadow-[0_10px_28px_-14px_rgba(37,99,235,0.12)]">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>Active Subscription Tier</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#2563EB] text-white shadow-2xs">
              <Sparkles className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 text-xl font-extrabold text-[#0F172A]">
            {user?.plan?.name || "Free Practice"}
          </div>
          <div className="mt-2 text-xs text-[#64748B]">
            Up to {user?.plan?.max_session_minutes || 10} min per interview session
          </div>
        </div>
      </div>

      {/* Quick Launch Cards with Real Track Previews */}
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/dashboard/start?category=visa"
          className="group overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white shadow-[0_10px_28px_-14px_rgba(37,99,235,0.16)] ring-1 ring-[#DBEAFE] transition hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-md"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src="/hero/practice-us-b1b2.jpg"
              alt="Visa Interviews track preview"
              className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#2563EB] shadow-2xs">
              <Globe className="h-3 w-3" /> Popular Track
            </span>
          </div>
          <div className="p-5">
            <h2 className="text-base font-bold text-[#0F172A]">Visa Interviews</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              6-step country setup &amp; tap profile across US, UK, Canada &amp; Schengen.
            </p>
            <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
              Launch Visa Wizard <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </div>
          </div>
        </Link>

        <Link
          href="/dashboard/start?category=job"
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
          <div className="p-5">
            <h2 className="text-base font-bold text-[#0F172A]">Job Interviews</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Software, Nursing, Finance, Sales &amp; behavioral STAR panels.
            </p>
            <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
              Browse Roles <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </div>
          </div>
        </Link>

        <Link
          href="/dashboard/start?category=academic"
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
          <div className="p-5">
            <h2 className="text-base font-bold text-[#0F172A]">Academic Panels</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Admissions, scholarships &amp; university credibility readiness.
            </p>
            <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488]">
              Start Academic <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </div>
          </div>
        </Link>

        <Link
          href="/dashboard/custom"
          className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-md"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src="/hero/practice-uk-visa.jpg"
              alt="Custom Interview Builder track preview"
              className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-indigo-700 shadow-2xs">
              <Sparkles className="h-3 w-3" /> Custom Brief
            </span>
          </div>
          <div className="p-5">
            <h2 className="text-base font-bold text-[#0F172A]">Custom Builder</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Paste any role description or bespoke interview scenario.
            </p>
            <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
              Open Custom Builder <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Sessions */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-bold text-slate-900">Recent Interviews</h2>
          <Link href="/dashboard/interviews" className="text-xs font-semibold text-blue-600 hover:underline">
            View all
          </Link>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-slate-500">Loading sessions...</div>
        ) : sessions.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-slate-600">You haven&apos;t practiced an interview yet.</p>
            <Link
              href="/dashboard/start"
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
            >
              Start Your First Session
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {sessions.slice(0, 6).map((s) => (
              <div key={s.public_id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                <div>
                  <div className="font-semibold text-slate-900">{s.title}</div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {s.category?.name} &bull; {s.difficulty} &bull; {Math.ceil(s.actual_duration_seconds / 60)}m
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {s.assessment?.overall_score != null && (
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                      {Number(s.assessment.overall_score).toFixed(1)}/100
                    </span>
                  )}
                  <Link
                    href={
                      s.status === "completed"
                        ? `/dashboard/reports/${s.public_id}`
                        : `/interview/${s.public_id}`
                    }
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {s.status === "completed" ? "View Report" : "Resume"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
