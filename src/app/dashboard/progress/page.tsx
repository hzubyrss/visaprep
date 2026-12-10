"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { RubricChart } from "@/components/RubricChart";
import { apiFetch } from "@/lib/api";

interface CategoryProgress {
  category_slug: string;
  category_name: string;
  completed_sessions: number;
  average_score: number;
  latest_score: number;
  trend: { session_public_id: string; title: string; score: number; date: string }[];
  dimensions: { key: string; label: string; average_score: number; latest_score: number }[];
}

export default function SkillsProgressPage() {
  const [categories, setCategories] = useState<CategoryProgress[]>([]);
  const [policyNote, setPolicyNote] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: { categories: CategoryProgress[]; comparison_policy: string } }>(
      "/reports/progress"
    )
      .then((res) => {
        setCategories(res.data?.categories || []);
        setPolicyNote(res.data?.comparison_policy || "");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold text-slate-900">Skills Progress</h1>
      <p className="mt-1 text-sm text-slate-600">
        {policyNote ||
          "Progress is tracked separately for each interview category so unrelated rubrics are never compared against each other."}
      </p>

      {loading ? (
        <div className="mt-8 text-sm text-slate-500">Loading progress analytics...</div>
      ) : categories.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">
            Complete at least one practice interview to start tracking your rubric growth over time.
          </p>
          <Link
            href="/dashboard/start"
            className="mt-4 inline-block rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white"
          >
            Start Practice Interview
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {categories.map((cat) => (
            <section key={cat.category_slug} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{cat.category_name}</h2>
                  <p className="text-xs text-slate-500">
                    {cat.completed_sessions} completed session(s) on this category rubric
                  </p>
                </div>
                <div className="flex gap-6 text-right">
                  <div>
                    <div className="text-xs text-slate-500">Average</div>
                    <div className="text-xl font-bold text-slate-900">{cat.average_score}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Latest</div>
                    <div className="text-xl font-bold text-blue-600">{cat.latest_score}</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Average Rubric Dimensions
                  </h3>
                  <div className="mt-4">
                    <RubricChart
                      dimensions={cat.dimensions.map((d) => ({
                        key: d.key,
                        label: d.label,
                        score: d.average_score,
                      }))}
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Session Score History
                  </h3>
                  <div className="mt-4 space-y-2.5">
                    {cat.trend.map((pt) => (
                      <Link
                        key={pt.session_public_id}
                        href={`/dashboard/reports/${pt.session_public_id}`}
                        className="flex items-center justify-between rounded-xl border border-slate-200/80 px-4 py-3 text-sm hover:bg-slate-50"
                      >
                        <div>
                          <div className="font-medium text-slate-900">{pt.title}</div>
                          <div className="text-xs text-slate-400">{pt.date}</div>
                        </div>
                        <span className="font-bold text-blue-600">{pt.score}/100</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
