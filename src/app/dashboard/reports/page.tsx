"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";
import { apiFetch } from "@/lib/api";
import { ScoreTierBadge } from "@/lib/score-feedback";

interface ReportListItem {
  public_id: string;
  title: string;
  created_at: string;
  category?: { slug: string; name: string };
  assessment?: { status: string; overall_score: number | null; summary: string | null };
}

export default function ReportsListPage() {
  const [items, setItems] = useState<ReportListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: ReportListItem[] }>("/reports")
      .then((res) => setItems(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold text-slate-900">Feedback Reports</h1>
      <p className="mt-1 text-sm text-slate-600">
        Evidence-backed practice evaluations, rubric breakdowns, and repeat drills.
      </p>

      <div className="mt-6 grid gap-4">
        {loading ? (
          <WorkspaceLoader label="Loading feedback reports..." />
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <FileText className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-2 text-sm text-slate-600">No completed reports yet.</p>
            <Link
              href="/dashboard/start?category=visa"
              className="mt-4 inline-block rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white"
            >
              Start an Interview
            </Link>
          </div>
        ) : (
          items.map((item) => (
            <Link
              key={item.public_id}
              href={`/dashboard/reports/${item.public_id}`}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#2563EB]"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#2563EB]">
                  <span>
                    {item.category?.name} &bull; {new Date(item.created_at).toLocaleDateString()}
                  </span>
                  {item.assessment?.overall_score != null && (
                    <ScoreTierBadge score={Number(item.assessment.overall_score)} size="xs" />
                  )}
                </div>
                <div className="mt-1 text-base font-bold text-slate-900">{item.title}</div>
                {item.assessment?.summary && (
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                    {item.assessment.summary}
                  </p>
                )}
              </div>
              <div className="text-right">
                <div className="text-2xl font-extrabold text-slate-900">
                  {item.assessment?.overall_score != null
                    ? `${Number(item.assessment.overall_score).toFixed(1)}/100`
                    : "—"}
                </div>
                <div className="text-[11px] font-semibold text-[#2563EB]">
                  View Feedback &rarr;
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </DashboardShell>
  );
}
