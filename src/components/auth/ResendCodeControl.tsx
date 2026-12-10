"use client";

import { RefreshCw } from "lucide-react";

interface ResendCodeControlProps {
  secondsLeft: number;
  busy: boolean;
  onResend: () => void;
}

export function ResendCodeControl({
  secondsLeft,
  busy,
  onResend,
}: ResendCodeControlProps) {
  const canResend = secondsLeft <= 0 && !busy;

  return (
    <div className="flex items-center justify-center gap-2 text-xs">
      <span className="text-slate-500">Didn&apos;t receive the code?</span>
      {canResend ? (
        <button
          type="button"
          onClick={onResend}
          className="inline-flex items-center gap-1 font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
        >
          <RefreshCw className="h-3 w-3" />
          Resend Code
        </button>
      ) : (
        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600 tabular-nums">
          Resend in {Math.max(1, secondsLeft)}s
        </span>
      )}
    </div>
  );
}
