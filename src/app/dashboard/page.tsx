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
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          <Mic className="h-4 w-4" />
          Start New Interview
        </Link>
      </div>

      {/* KPI Row */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Credit Balance</span>
            <CreditCard className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-3xl font-bold text-slate-900">
            {user?.credit_balance ?? 0}
          </div>
          <Link href="/dashboard/billing" className="mt-2 inline-block text-xs font-semibold text-blue-600 hover:underline">
            Manage plan & credits &rarr;
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Completed Practice Sessions</div>
          <div className="mt-2 text-3xl font-bold text-slate-900">{completedCount}</div>
          <div className="mt-2 text-xs text-slate-500">
            Total started: {sessions.length}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Active Subscription Tier</div>
          <div className="mt-2 text-xl font-bold text-slate-900">
            {user?.plan?.name || "Free Practice"}
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Up to {user?.plan?.max_session_minutes || 10} min per interview session
          </div>
        </div>
      </div>

      {/* Quick Launch Cards */}
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/dashboard/start?category=visa"
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#1E3A8A]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A]">
            <Globe className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-[#0F172A]">Visa Interviews</h2>
          <p className="mt-1 text-sm text-slate-600">
            6-step country setup &amp; tap profile across US, UK &amp; Canada.
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A]">
            Launch Visa Wizard <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </div>
        </Link>

        <Link
          href="/dashboard/start?category=job"
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#1E3A8A]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
            <Briefcase className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-[#0F172A]">Job Interviews</h2>
          <p className="mt-1 text-sm text-slate-600">
            10 career fields — Software, Nursing, Finance, Sales &amp; more.
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A]">
            Browse Roles <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </div>
        </Link>

        <Link
          href="/dashboard/start?category=academic"
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#0F766E]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-[#0F172A]">Academic Panels</h2>
          <p className="mt-1 text-sm text-slate-600">
            Admissions, scholarships &amp; university credibility prep.
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E]">
            Start Academic <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </div>
        </Link>

        <Link
          href="/dashboard/custom"
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#1E3A8A]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-[#0F172A]">Custom Builder</h2>
          <p className="mt-1 text-sm text-slate-600">
            Paste any job description or custom scenario brief on demand.
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A]">
            Open Custom Builder <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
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
