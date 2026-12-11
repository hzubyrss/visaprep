"use client";

import {
  getDimensionImprovementTip,
  getScoreTier,
  ScoreTierBadge,
} from "@/lib/score-feedback";

interface DimensionScore {
  key: string;
  label: string;
  score: number;
  rationale?: string;
}

export function RubricChart({
  dimensions,
  showTips = true,
}: {
  dimensions: DimensionScore[];
  showTips?: boolean;
}) {
  if (!dimensions || dimensions.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {dimensions.map((dim) => {
        const pct = Math.max(0, Math.min(100, Math.round(dim.score)));
        const tier = getScoreTier(pct);
        const autoTip =
          showTips && !dim.rationale && pct < 75
            ? getDimensionImprovementTip(dim.key, dim.label)
            : null;

        return (
          <div key={dim.key} className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="font-semibold text-slate-800">{dim.label}</span>
              <div className="flex items-center gap-2">
                <ScoreTierBadge score={pct} size="xs" />
                <span className="font-extrabold tabular-nums text-slate-900">{pct}/100</span>
              </div>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-500 ${tier.barClass}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            {dim.rationale ? (
              <p className="text-xs leading-5 text-slate-600">{dim.rationale}</p>
            ) : autoTip ? (
              <p className="text-[11.5px] leading-relaxed text-slate-500">
                <strong className="font-semibold text-slate-700">How to improve:</strong> {autoTip}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
