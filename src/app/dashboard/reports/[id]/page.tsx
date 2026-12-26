"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Printer,
  RotateCcw,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { RubricChart } from "@/components/RubricChart";
import { apiFetch } from "@/lib/api";
import { ScoreTierBadge } from "@/lib/score-feedback";

interface ReportPayload {
  session: {
    public_id: string;
    title: string;
    category: { slug: string; name: string; strategy_key: string };
    difficulty: string;
    language: string;
    duration_seconds: number;
    created_at: string;
  };
  assessment: {
    status: string;
    overall_score: number | null;
    rubric_name: string | null;
    dimension_scores: { key: string; label: string; score: number; rationale?: string }[];
    summary: string;
    strengths: string[];
    improvements: string[];
    practice_priorities: string[];
    category_specific_feedback: Record<string, unknown>;
    findings: {
      id: number;
      sequence_number: number;
      question_text: string;
      candidate_answer_excerpt: string;
      score: number | null;
      competency: string | null;
      feedback: string;
      suggested_answer_structure: string | null;
      evidence_quotes: string[];
      needs_repeat: boolean;
    }[];
  } | null;
  transcript: {
    id: number;
    sequence_number: number;
    speaker: string;
    text: string;
  }[];
  comparison: {
    category_scope: string;
    note: string;
    score_delta_vs_previous: number | null;
    previous_sessions: {
      session_public_id: string;
      title: string;
      overall_score: number;
      generated_at: string;
    }[];
  };
  weak_questions: { question_text: string; score: number }[];
}

export default function ReportDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [report, setReport] = useState<ReportPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [repeating, setRepeating] = useState(false);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    let active = true;
    let pollTimer: ReturnType<typeof setTimeout> | null = null;

    const loadReport = async () => {
      try {
        const res = await apiFetch<{ data: ReportPayload }>(`/reports/${id}`);
        if (!active) return;
        setReport(res.data);
        setLoading(false);

        const st = res.data?.assessment?.status;
        if (st === "pending" || st === "processing") {
          pollTimer = setTimeout(loadReport, 2500);
        }
      } catch {
        if (active) setLoading(false);
      }
    };

    loadReport();

    return () => {
      active = false;
      if (pollTimer) clearTimeout(pollTimer);
    };
  }, [id]);

  const repeatWeakQuestions = async () => {
    if (!report || report.weak_questions.length === 0) return;
    setRepeating(true);
    try {
      const created = await apiFetch<{ data: { public_id: string } }>("/interviews", {
        method: "POST",
        body: JSON.stringify({
          category_slug: report.session.category.slug,
          difficulty: "focused_practice",
          duration_minutes: 5,
          title: `Repeat Weak Questions — ${report.session.title}`,
          repeat_question_texts: report.weak_questions.map((w) => w.question_text),
          microphone_consent: true,
        }),
      });
      router.push(`/interview/${created.data.public_id}`);
    } finally {
      setRepeating(false);
    }
  };

  const retryAssessment = async () => {
    if (retrying) return;
    setRetrying(true);
    try {
      const res = await apiFetch<{ data: ReportPayload }>(`/reports/${id}/retry`, {
        method: "POST",
      });
      setReport(res.data);
    } finally {
      setRetrying(false);
    }
  };

  const openPrintable = async () => {
    const res = await fetch(`/api/v1/reports/${id}/print`, {
      credentials: "include",
      headers: { "X-Client-Type": "web" },
    });
    const html = await res.text();
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(html);
      win.document.close();
    }
  };

  return (
    <DashboardShell>
      <Link
        href="/dashboard/reports"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Reports
      </Link>

      {loading || !report ? (
        <div className="mt-6 text-sm text-slate-500">Loading interview report...</div>
      ) : (
        <div className="mt-4 space-y-6">
          {/* Header Card */}
          <div className="flex flex-wrap items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                {report.session.category.name} &bull; {report.session.difficulty}
              </div>
              <h1 className="mt-1 text-2xl font-bold text-slate-900">{report.session.title}</h1>
              <div className="mt-1 text-xs text-slate-500">
                Duration: {Math.floor(report.session.duration_seconds / 60)}m{" "}
                {report.session.duration_seconds % 60}s &bull;{" "}
                {new Date(report.session.created_at).toLocaleString()}
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={openPrintable}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Printer className="h-3.5 w-3.5" /> Export / Print PDF
                </button>
                {report.weak_questions.length > 0 && (
                  <button
                    type="button"
                    disabled={repeating}
                    onClick={repeatWeakQuestions}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {repeating
                      ? "Creating Drill..."
                      : `Repeat ${report.weak_questions.length} Weak Question(s)`}
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-4 text-center">
              <div className="text-xs font-semibold uppercase text-slate-500">Practice Score</div>
              <div className="mt-1 text-4xl font-bold text-blue-600">
                {report.assessment?.overall_score != null
                  ? Number(report.assessment.overall_score).toFixed(1)
                  : retrying
                  ? "Scoring..."
                  : report.assessment?.status === "failed"
                  ? "Retry"
                  : "Pending"}
              </div>
              {report.assessment?.overall_score != null && (
                <div className="mt-2 flex justify-center">
                  <ScoreTierBadge score={Number(report.assessment.overall_score)} />
                </div>
              )}
              {report.comparison.score_delta_vs_previous !== null && (
                <div
                  className={`mt-1 text-xs font-semibold ${
                    report.comparison.score_delta_vs_previous >= 0
                      ? "text-emerald-700"
                      : "text-amber-700"
                  }`}
                >
                  {report.comparison.score_delta_vs_previous >= 0 ? "+" : ""}
                  {report.comparison.score_delta_vs_previous} vs prior {report.comparison.category_scope} session
                </div>
              )}
            </div>
          </div>

          {(!report.assessment || report.assessment.status === "failed") && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-sm text-amber-950">
              <div>
                <strong>Score generation timed out on the first pass.</strong> Your full interview
                transcript is safely saved below &mdash; click once to generate your complete
                rubric score and question-by-question feedback now.
              </div>
              <button
                type="button"
                disabled={retrying}
                onClick={retryAssessment}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-blue-700 disabled:opacity-60"
              >
                <RotateCcw className={`h-3.5 w-3.5 ${retrying ? "animate-spin" : ""}`} />
                {retrying ? "Generating Score..." : "Generate Practice Score Now"}
              </button>
            </div>
          )}

          {report.assessment && (report.assessment.status === "pending" || report.assessment.status === "processing") && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 text-sm text-blue-900">
              <strong>Generating your evidence-backed assessment...</strong> Our assessment worker
              is evaluating your transcript against the {report.session.category.name} rubric. This
              page refreshes automatically every few seconds.
            </div>
          )}

          {report.assessment && report.assessment.status === "completed" && (
            <>
              {/* Executive Summary & Rubric Chart */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
                  <h2 className="text-base font-bold text-slate-900">
                    {report.assessment.rubric_name || "Category Performance Chart"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{report.assessment.summary}</p>
                  <div className="mt-6">
                    <RubricChart dimensions={report.assessment.dimension_scores} />
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h3 className="text-sm font-bold text-emerald-700">Strengths</h3>
                    <ul className="mt-2.5 space-y-2 text-xs leading-5 text-slate-700">
                      {report.assessment.strengths.map((s, i) => (
                        <li key={i} className="flex gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h3 className="text-sm font-bold text-amber-700">Areas for Improvement</h3>
                    <ul className="mt-2.5 space-y-2 text-xs leading-5 text-slate-700">
                      {report.assessment.improvements.map((item, i) => (
                        <li key={i} className="flex gap-2">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                    <h3 className="text-sm font-bold text-blue-900">
                      Category-Specific Insights ({report.session.category.name})
                    </h3>
                    <dl className="mt-2.5 space-y-2 text-xs">
                      {Object.entries(report.assessment.category_specific_feedback || {}).map(
                        ([key, val]) => (
                          <div key={key}>
                            <dt className="font-semibold capitalize text-slate-800">
                              {key.replaceAll("_", " ")}
                            </dt>
                            <dd className="text-slate-600">
                              {Array.isArray(val) ? val.join(", ") || "None flagged" : String(val)}
                            </dd>
                          </div>
                        )
                      )}
                    </dl>
                  </div>
                </div>
              </div>

              {/* Question-by-Question Findings */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-base font-bold text-slate-900">Question-by-Question Analysis</h2>
                <div className="mt-4 space-y-4">
                  {report.assessment.findings.map((f) => {
                    const isAssisted =
                      /assisted|help me/i.test(f.feedback || "") ||
                      /help_me_coach/i.test(f.candidate_answer_excerpt || "");
                    return (
                      <div key={f.id} className="rounded-xl border border-slate-200/80 p-5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="font-semibold text-slate-900">
                            Q{f.sequence_number}: {f.question_text}
                          </h3>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {isAssisted && (
                              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-[#0F766E] ring-1 ring-[#99F6E4]">
                                Assisted &bull; Practice Solo Next
                              </span>
                            )}
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                f.needs_repeat
                                  ? "bg-amber-50 text-amber-800"
                                  : "bg-emerald-50 text-emerald-700"
                              }`}
                            >
                              {f.score ?? "—"}/100 {f.needs_repeat ? "• Repeat Suggested" : ""}
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                          <strong>Your Answer:</strong> {f.candidate_answer_excerpt}
                        </div>
                        <p className="mt-3 text-sm text-slate-700">{f.feedback}</p>
                        {f.suggested_answer_structure && (
                          <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50/40 p-3 text-xs text-blue-900">
                            <strong>Suggested Stronger Structure:</strong>{" "}
                            {f.suggested_answer_structure}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {/* Full Transcript */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-bold text-slate-900">Full Interview Transcript</h2>
            <div className="mt-4 space-y-3">
              {report.transcript.map((t) => {
                const isHelpMarker = t.text.trim().startsWith("[HELP_ME_COACH]");
                return (
                  <div
                    key={t.id}
                    className={`rounded-xl p-3.5 text-sm ${
                      isHelpMarker
                        ? "border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]"
                        : t.speaker === "interviewer"
                        ? "border border-slate-200 bg-slate-50"
                        : "border border-blue-100 bg-blue-50/40"
                    }`}
                  >
                    <div className="text-[11px] font-semibold uppercase text-slate-500">
                      {isHelpMarker
                        ? "Live AI Coaching"
                        : t.speaker === "interviewer"
                        ? "AI Interviewer"
                        : "You"}
                    </div>
                    <p className="mt-1 text-slate-800">
                      {isHelpMarker
                        ? "You tapped Help Me for a live answer-structure coaching tip on this question."
                        : t.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </DashboardShell>
  );
}
