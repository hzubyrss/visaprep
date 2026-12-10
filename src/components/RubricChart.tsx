"use client";

interface DimensionScore {
  key: string;
  label: string;
  score: number;
  rationale?: string;
}

export function RubricChart({ dimensions }: { dimensions: DimensionScore[] }) {
  if (!dimensions || dimensions.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {dimensions.map((dim) => {
        const pct = Math.max(0, Math.min(100, Math.round(dim.score)));
        const barColor =
          pct >= 80
            ? "bg-emerald-600"
            : pct >= 65
            ? "bg-blue-600"
            : "bg-amber-500";

        return (
          <div key={dim.key} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-800">{dim.label}</span>
              <span className="font-semibold tabular-nums text-slate-900">
                {pct}/100
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            {dim.rationale && (
              <p className="text-xs text-slate-500">{dim.rationale}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
