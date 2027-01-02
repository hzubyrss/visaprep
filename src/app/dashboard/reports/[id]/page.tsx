"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  Printer,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { RubricChart } from "@/components/RubricChart";
import { resolveAnalyticsVisaTrack, trackInterviewCompleted } from "@/lib/analytics";
import { apiFetch } from "@/lib/api";
import { ScoreTierBadge } from "@/lib/score-feedback";

interface ReportPayload {
  session: {
    public_id: string;
    title: string;
    category: { slug: string; name: string; strategy_key: string };
    country?: { iso_code?: string; slug?: string; name?: string } | null;
    visa_type?: { code?: string; slug?: string; name?: string } | null;
    difficulty: string;
    language: string;
    duration_seconds: number;
    target_duration_minutes?: number;
    is_free_diagnostic?: boolean;
    created_at: string;
  };
  assessment: {
    status: string;
    is_free_diagnostic?: boolean;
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

function extractTopConsularRedFlag(report: ReportPayload): string {
  const catFeedback = report.assessment?.category_specific_feedback || {};
  const explicitFlag =
    catFeedback.top_red_flag ||
    catFeedback.primary_red_flag ||
    catFeedback.consular_red_flag;
  if (typeof explicitFlag === "string" && explicitFlag.trim()) {
    return explicitFlag.trim();
  }
  if (Array.isArray(explicitFlag) && explicitFlag.length > 0 && explicitFlag[0]) {
    return String(explicitFlag[0]);
  }
  if (report.assessment?.improvements?.length) {
    return report.assessment.improvements[0];
  }
  const weakestFinding = [...(report.assessment?.findings || [])].sort(
    (a, b) => (a.score ?? 100) - (b.score ?? 100),
  )[0];
  if (weakestFinding?.feedback) {
    return weakestFinding.feedback;
  }
  return "Tighten spoken specificity on funding math and post-trip home-country return anchors before standing at the consular window.";
}

export default function ReportDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [report, setReport] = useState<ReportPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [repeating, setRepeating] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const trackedCompletionRef = useRef(false);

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

  const isFreeDiagnostic = Boolean(
    report?.session?.is_free_diagnostic ||
      report?.session?.target_duration_minutes === 3 ||
      report?.assessment?.is_free_diagnostic ||
      report?.assessment?.category_specific_feedback?.is_free_diagnostic,
  );

  // Fire zero-PII GA4 interview_completed event once when rubric scorecard renders
  useEffect(() => {
    if (!report || report.assessment?.status !== "completed" || trackedCompletionRef.current) {
      return;
    }
    trackedCompletionRef.current = true;
    const dedupeKey = `vp_interview_completed_${report.session.public_id}`;
    try {
      if (window.sessionStorage.getItem(dedupeKey) === "1") return;
      window.sessionStorage.setItem(dedupeKey, "1");
    } catch {
      // ignore storage restrictions
    }

    trackInterviewCompleted({
      visaTrack: resolveAnalyticsVisaTrack({
        countrySlug: report.session.country?.slug,
        countryIso: report.session.country?.iso_code,
        visaSlug: report.session.visa_type?.slug,
        categorySlug: report.session.category?.slug,
        title: report.session.title,
      }),
      interviewLanguage: report.session.language || "en",
      sessionTier: isFreeDiagnostic ? "free_diagnostic" : "paid_credit",
      durationSeconds: report.session.duration_seconds || 0,
      readinessScore: report.assessment.overall_score,
    });
  }, [isFreeDiagnostic, report]);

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
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
                <span>
                  {report.session.category.name} &bull; {report.session.difficulty}
                </span>
                {isFreeDiagnostic && (
                  <span className="rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0F766E] ring-1 ring-[#99F6E4]">
                    Free 3-Min Diagnostic Pass
                  </span>
                )}
              </div>
              <h1 className="mt-1 text-2xl font-bold text-slate-900">{report.session.title}</h1>
              <div className="mt-1 text-xs text-slate-500">
                Duration: {Math.floor(report.session.duration_seconds / 60)}m{" "}
                {report.session.duration_seconds % 60}s &bull;{" "}
                {new Date(report.session.created_at).toLocaleString()}
              </div>
              {!isFreeDiagnostic && (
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
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-4 text-center">
              <div className="text-xs font-semibold uppercase text-slate-500">
                Overall Readiness Score
              </div>
              <div className="mt-1 flex items-baseline justify-center gap-1 text-4xl font-extrabold text-blue-600">
                {report.assessment?.overall_score != null ? (
                  <>
                    <span>{Number(report.assessment.overall_score).toFixed(0)}</span>
                    <span className="text-base font-bold text-slate-400">/100</span>
                  </>
                ) : retrying ? (
                  <span className="text-2xl">Scoring...</span>
                ) : report.assessment?.status === "failed" ? (
                  <span className="text-2xl">Retry</span>
                ) : (
                  <span className="text-2xl">Pending</span>
                )}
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
                  {report.comparison.score_delta_vs_previous} vs prior{" "}
                  {report.comparison.category_scope} session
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

          {report.assessment &&
            (report.assessment.status === "pending" ||
              report.assessment.status === "processing") && (
              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 text-sm text-blue-900">
                <strong>Generating your evidence-backed assessment...</strong> Our assessment
                worker is evaluating your transcript against the {report.session.category.name}{" "}
                rubric. This page refreshes automatically every few seconds.
              </div>
            )}

          {report.assessment && report.assessment.status === "completed" && isFreeDiagnostic && (
            <>
              {/* Post-Diagnostic Summary: 4-Pillar Summary Bars + #1 Detected Consular Red Flag */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    4-Pillar Diagnostic Breakdown
                  </div>
                  <h2 className="mt-1 text-base font-extrabold text-slate-900">
                    {report.assessment.rubric_name ||
                      "Clarity, Consistency, Home Ties & Financial Credibility"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{report.assessment.summary}</p>
                  <div className="mt-6">
                    <RubricChart dimensions={report.assessment.dimension_scores} />
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                  <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/75 p-5 shadow-2xs">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-amber-900">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-700" />
                      #1 Detected Consular Red Flag
                    </div>
                    <p className="mt-3 text-sm font-semibold leading-6 text-slate-900">
                      {extractTopConsularRedFlag(report)}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-amber-900/90">
                      Detected from your spoken diagnostic transcript. Upgrade below to unlock
                      15-minute skeptical officer probing and word-for-word stronger answer
                      rewrites before embassy day.
                    </p>
                  </div>

                  {report.assessment.strengths.length > 0 && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <h3 className="text-xs font-extrabold uppercase tracking-wide text-emerald-700">
                        Initial Spoken Strength
                      </h3>
                      <div className="mt-2 flex items-start gap-2 text-xs leading-5 text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{report.assessment.strengths[0]}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Post-Diagnostic Conversion Paywall Card */}
              <section className="relative overflow-hidden rounded-3xl border-2 border-[#2563EB] bg-gradient-to-br from-[#EFF6FF] via-white to-[#F0FDFA] p-6 shadow-[0_22px_50px_-16px_rgba(37,99,235,0.28)] sm:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                      <Lock className="h-3 w-3" />
                      Diagnostic Complete &bull; Unlock Full Coaching
                    </div>
                    <h2 className="mt-3 text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
                      Full 15-Minute Probing Mode &amp; Answer-by-Answer Rewrite Coaching
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">
                      Your complimentary 3-minute diagnostic pass has been used. Unlock full-length
                      10–15 minute simulated consular interviews with dynamic Section 214(b) &amp;
                      financial follow-ups, complete question-by-question scoring, and customized
                      2-sentence answer upgrades—with <strong>zero monthly auto-renewal</strong>.
                    </p>

                    {/* Blurred / Locked Preview Snippet */}
                    <div className="mt-4 rounded-2xl border border-[#BFDBFE] bg-white/80 p-4">
                      <div className="flex items-center justify-between text-xs font-bold text-[#1E3A8A]">
                        <span>Locked Answer-by-Answer Rewrite Coaching Preview</span>
                        <span className="inline-flex items-center gap-1 text-[#2563EB]">
                          <Lock className="h-3 w-3" /> Locked
                        </span>
                      </div>
                      <div className="mt-2 select-none space-y-1.5 text-xs text-slate-400 blur-[3.5px]">
                        <p>
                          Suggested Stronger Structure: Lead directly with your exact Form I-20 /
                          trip dates in sentence one, then anchor your verified sponsor income and
                          return obligation in sentence two.
                        </p>
                        <p>
                          Follow-Up Drill: Practice handling rapid interruption when the officer
                          challenges sponsor liquidity or travel history.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex w-full shrink-0 flex-col gap-3 lg:w-[360px]">
                    <Link
                      href="/dashboard/billing?plan=credit-pack-10"
                      className="group flex min-h-[54px] w-full items-center justify-between gap-2 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-5 py-3.5 text-left text-xs font-extrabold text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)] transition hover:from-[#1D4ED8] hover:to-[#1E40AF] sm:text-sm"
                    >
                      <span className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        <span>
                          Most Popular: 10-Credit Exam-Week Pack &mdash; $15 (5 Full Interviews)
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" />
                    </Link>

                    <Link
                      href="/dashboard/billing?plan=credit-pack-2"
                      className="group flex min-h-[48px] w-full items-center justify-between gap-2 rounded-2xl border-2 border-[#93C5FD] bg-white px-5 py-3 text-left text-xs font-extrabold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB] hover:bg-[#F8FBFF] hover:text-[#1D4ED8] sm:text-sm"
                    >
                      <span>Unlock 1 Full Mock Interview &mdash; $5 (One-Time)</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#2563EB] transition group-hover:translate-x-0.5" />
                    </Link>

                    <p className="text-center text-[11px] font-medium text-slate-500">
                      One-time USD payment &bull; Works with international Visa/Mastercard &bull;
                      Never auto-renews
                    </p>
                  </div>
                </div>
              </section>
            </>
          )}

          {report.assessment && report.assessment.status === "completed" && !isFreeDiagnostic && (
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
                        ),
                      )}
                    </dl>
                  </div>
                </div>
              </div>

              {/* Question-by-Question Findings */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-base font-bold text-slate-900">
                  Question-by-Question Analysis
                </h2>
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
