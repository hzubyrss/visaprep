import { AlertCircle, AlertTriangle, Award, CheckCircle2 } from "lucide-react";

export type ScoreTierKey = "poor" | "average" | "good" | "strong";

export interface ScoreTierMeta {
  key: ScoreTierKey;
  label: "Poor" | "Average" | "Good" | "Strong";
  badgeClass: string;
  barClass: string;
  panelClass: string;
  headline: string;
  actionSummary: string;
}

export function getScoreTier(rawScore?: number | null): ScoreTierMeta {
  const score = Number(rawScore ?? 0);

  if (score < 45) {
    return {
      key: "poor",
      label: "Poor",
      badgeClass: "bg-red-50 text-red-700 ring-1 ring-red-200",
      barClass: "bg-red-500",
      panelClass: "border-red-200 bg-red-50/70 text-red-950",
      headline: "Needs Immediate Practice",
      actionSummary:
        "Your answers were too brief, unclear, or inconsistent with your visa profile. Focus on complete 2–3 sentence answers with exact dates, funding facts, and home-country ties.",
    };
  }

  if (score < 70) {
    return {
      key: "average",
      label: "Average",
      badgeClass: "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
      barClass: "bg-amber-500",
      panelClass: "border-amber-200 bg-amber-50/75 text-amber-950",
      headline: "Average Readiness — Needs Sharper Details",
      actionSummary:
        "Your core story is understandable, but consular officers expect sharper specifics. Strengthen your weakest areas below with exact dates, clear sponsor/income numbers, and concise 2–3 sentence answers.",
    };
  }

  if (score < 85) {
    return {
      key: "good",
      label: "Good",
      badgeClass: "bg-blue-50 text-[#1D4ED8] ring-1 ring-blue-200",
      barClass: "bg-[#2563EB]",
      panelClass: "border-blue-200 bg-[#EFF6FF]/75 text-slate-900",
      headline: "Good Readiness — Almost Consular Ready",
      actionSummary:
        "Your answers are well-structured. Polish any dimension under 80 below so your delivery stays effortless under fast follow-up questions.",
    };
  }

  return {
    key: "strong",
    label: "Strong",
    badgeClass: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    barClass: "bg-emerald-600",
    panelClass: "border-emerald-200 bg-emerald-50/70 text-emerald-950",
    headline: "Strong Readiness — Clear & Confident",
    actionSummary:
      "Excellent factual consistency, clarity, and pacing. Keep rehearsing difficult follow-ups to maintain natural confidence.",
  };
}

export function ScoreTierIcon({
  score,
  className = "h-3.5 w-3.5",
}: {
  score?: number | null;
  className?: string;
}) {
  const tier = getScoreTier(score);
  if (tier.key === "poor") return <AlertCircle className={`${className} shrink-0 text-red-600`} />;
  if (tier.key === "average")
    return <AlertTriangle className={`${className} shrink-0 text-amber-600`} />;
  if (tier.key === "good")
    return <CheckCircle2 className={`${className} shrink-0 text-[#2563EB]`} />;
  return <Award className={`${className} shrink-0 text-emerald-600`} />;
}

export function ScoreTierBadge({
  score,
  showScore = false,
  size = "sm",
}: {
  score?: number | null;
  showScore?: boolean;
  size?: "xs" | "sm";
}) {
  if (score === null || score === undefined || Number.isNaN(Number(score))) {
    return null;
  }
  const tier = getScoreTier(score);
  const rounded = Math.round(Number(score));

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full font-bold ${
        size === "xs" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${tier.badgeClass}`}
    >
      <ScoreTierIcon score={score} className={size === "xs" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      <span>{tier.label}</span>
      {showScore && <span>&bull; {rounded}/100</span>}
    </span>
  );
}

export function getDimensionImprovementTip(key: string, label: string): string {
  const haystack = `${key} ${label}`.toLowerCase();

  if (haystack.includes("consistency") || haystack.includes("profile") || haystack.includes("applicant")) {
    return "Match your spoken dates, cities, sponsor, and employment facts 100% with your saved application profile.";
  }
  if (haystack.includes("purpose") || haystack.includes("itinerary") || haystack.includes("travel")) {
    return "Name your exact destination city, planned travel month, stay length, and main purpose in your first 2 sentences.";
  }
  if (haystack.includes("employment") || haystack.includes("funding") || haystack.includes("financial") || haystack.includes("ties")) {
    return "Clearly state your role/income (or sponsor's profession), who pays for the trip, and strong ties bringing you back home.";
  }
  if (haystack.includes("completeness") || haystack.includes("complete")) {
    return "Answer the entire question directly (what, where, when, and why) instead of giving 2–3 word replies that require extra probing.";
  }
  if (haystack.includes("concise") || haystack.includes("spoken") || haystack.includes("communication") || haystack.includes("clarity")) {
    return "Keep answers to 2–3 crisp, natural sentences (15–25 seconds) without long pauses, filler words, or off-topic details.";
  }
  if (haystack.includes("star") || haystack.includes("behavioral") || haystack.includes("example")) {
    return "Structure examples using Situation, Task, your specific Action, and measurable Result.";
  }

  return `Give concrete facts, dates, and concise 2–3 sentence examples to strengthen ${label.toLowerCase()}.`;
}
