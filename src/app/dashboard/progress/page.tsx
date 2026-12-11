"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, Target } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { RubricChart } from "@/components/RubricChart";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";
import { apiFetch } from "@/lib/api";
import {
  getDimensionImprovementTip,
  getScoreTier,
  ScoreTierBadge,
  ScoreTierIcon,
} from "@/lib/score-feedback";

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
  const [loading, setLoading] = useState(true);
  const [navigatingLabel, setNavigatingLabel] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<{ data: { categories: CategoryProgress[]; comparison_policy: string } }>(
      "/reports/progress"
    )
      .then((res) => {
        setCategories(res.data?.categories || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell>
      {navigatingLabel && <WorkspaceLoader overlay label={navigatingLabel} />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
            Skills Progress &amp; Feedback
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            See your current readiness rating and exact areas to improve before your real interview.
          </p>
        </div>
      </div>

      {loading ? (
        <WorkspaceLoader label="Analyzing your interview scores &amp; feedback..." />
      ) : categories.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">
            Complete your first practice interview to unlock score ratings and improvement tips.
          </p>
          <Link
            href="/dashboard/start?category=visa"
            onClick={() => setNavigatingLabel("Opening Visa Interview Setup...")}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1D4ED8]"
          >
            Start Practice Interview
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-5 space-y-6">
          {categories.map((cat) => {
            const latestTier = getScoreTier(cat.latest_score);
            const weakestDimensions = [...cat.dimensions]
              .sort((a, b) => a.average_score - b.average_score)
              .filter((d) => d.average_score < 80)
              .slice(0, 3);
            const latestSessionId = cat.trend[cat.trend.length - 1]?.session_public_id;

            return (
              <section
                key={cat.category_slug}
                className="rounded-2xl border border-[#DCE8F8] bg-white p-5 shadow-2xs sm:p-6"
              >
                {/* Top Summary Header with Rating Badge */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-extrabold text-[#0F172A]">{cat.category_name}</h2>
                      <ScoreTierBadge score={cat.latest_score} />
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {cat.completed_sessions} completed session
                      {cat.completed_sessions === 1 ? "" : "s"}
                    </p>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="text-right">
                      <div className="text-[11px] font-semibold text-slate-500">Average</div>
                      <div className="text-xl font-extrabold text-slate-900">
                        {cat.average_score}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-semibold text-slate-500">Latest</div>
                      <div className="text-xl font-extrabold text-[#2563EB]">{cat.latest_score}</div>
                    </div>
                  </div>
                </div>

                {/* Actionable "What You Need to Improve" Coaching Card */}
                <div className={`mt-4 rounded-2xl border p-4 sm:p-5 ${latestTier.panelClass}`}>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/90 shadow-2xs">
                      <ScoreTierIcon score={cat.latest_score} className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-extrabold text-[#0F172A]">
                          {latestTier.headline}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs leading-5 text-slate-700">
                        {latestTier.actionSummary}
                      </p>

                      {weakestDimensions.length > 0 && (
                        <div className="mt-3.5 space-y-2">
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                            <Target className="h-3.5 w-3.5 text-[#2563EB]" />
                            What You Need to Improve Next
                          </div>
                          <ul className="space-y-2">
                            {weakestDimensions.map((dim) => (
                              <li
                                key={dim.key}
                                className="rounded-xl border border-white/80 bg-white/90 px-3.5 py-2.5 text-xs shadow-2xs"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-bold text-[#0F172A]">{dim.label}</span>
                                  <ScoreTierBadge score={dim.average_score} showScore size="xs" />
                                </div>
                                <p className="mt-1 leading-relaxed text-slate-600">
                                  {getDimensionImprovementTip(dim.key, dim.label)}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <Link
                          href={`/dashboard/start?category=${cat.category_slug}`}
                          onClick={() => setNavigatingLabel("Opening Interview Setup...")}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#1D4ED8]"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          Practice &amp; Improve Score
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        {latestSessionId && (
                          <Link
                            href={`/dashboard/reports/${latestSessionId}`}
                            onClick={() =>
                              setNavigatingLabel("Loading question-by-question feedback...")
                            }
                            className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0F172A] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                          >
                            View Question-by-Question Feedback
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rubric Breakdown + Session History */}
                <div className="mt-6 grid gap-7 lg:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Rubric Breakdown &amp; Improvement Tips
                    </h3>
                    <div className="mt-3.5">
                      <RubricChart
                        showTips
                        dimensions={cat.dimensions.map((d) => ({
                          key: d.key,
                          label: d.label,
                          score: d.average_score,
                        }))}
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Session Score History (Tap for Full Report)
                    </h3>
                    <div className="mt-3.5 space-y-2.5">
                      {cat.trend.map((pt) => (
                        <Link
                          key={pt.session_public_id}
                          href={`/dashboard/reports/${pt.session_public_id}`}
                          onClick={() => setNavigatingLabel("Opening interview feedback report...")}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm transition hover:border-[#2563EB] hover:bg-[#F8FBFF]"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-semibold text-slate-900">{pt.title}</div>
                            <div className="mt-0.5 text-xs text-slate-400">
                              {pt.date} &bull; View feedback &rarr;
                            </div>
                          </div>
                          <div className="flex shrink-0 flex-col items-end gap-1">
                            <span className="text-sm font-extrabold text-[#0F172A]">
                              {pt.score}/100
                            </span>
                            <ScoreTierBadge score={pt.score} size="xs" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </DashboardShell>
  );
}
