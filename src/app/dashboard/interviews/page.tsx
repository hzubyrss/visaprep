"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";

interface SessionItem {
  public_id: string;
  title: string;
  status: string;
  difficulty: string;
  language: string;
  actual_duration_seconds: number;
  created_at: string;
  category?: { slug: string; name: string };
  assessment?: { status: string; overall_score: number | null } | null;
}

export default function InterviewHistoryPage() {
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = filter ? `/interviews?category_slug=${filter}` : "/interviews";
    setLoading(true);
    apiFetch<{ data: SessionItem[] }>(q)
      .then((res) => setSessions(res.data || []))
      .finally(() => setLoading(false));
  }, [filter]);

  return (
    <DashboardShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Interview History</h1>
          <p className="mt-1 text-sm text-slate-600">
            Revisit completed simulations, transcripts, and feedback reports.
          </p>
        </div>

        <div className="flex gap-2">
          {[
            { slug: "", label: "All" },
            { slug: "visa", label: "Visa" },
            { slug: "job", label: "Job" },
            { slug: "custom", label: "Custom" },
          ].map((tab) => (
            <button
              key={tab.slug}
              type="button"
              onClick={() => setFilter(tab.slug)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                filter === tab.slug
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <div className="p-6 text-sm text-slate-500">Loading history...</div>
        ) : sessions.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No sessions found for this filter.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {sessions.map((s) => (
              <div key={s.public_id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                <div>
                  <div className="font-semibold text-slate-900">{s.title}</div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {s.category?.name} &bull; {s.difficulty} &bull;{" "}
                    {Math.floor(s.actual_duration_seconds / 60)}m {s.actual_duration_seconds % 60}s &bull;{" "}
                    {new Date(s.created_at).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {s.status}
                  </span>
                  {s.assessment?.overall_score != null && (
                    <span className="rounded-full bg-blue-50 px-3 py-0.5 text-xs font-bold text-blue-700">
                      {Number(s.assessment.overall_score).toFixed(1)}/100
                    </span>
                  )}
                  <Link
                    href={
                      s.status === "completed"
                        ? `/dashboard/reports/${s.public_id}`
                        : `/interview/${s.public_id}`
                    }
                    className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    {s.status === "completed" ? "Open Report" : "Enter Room"}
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
