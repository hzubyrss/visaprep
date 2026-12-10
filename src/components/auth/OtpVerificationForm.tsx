"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { AuthErrorAlert } from "./AuthErrorAlert";
import { ResendCodeControl } from "./ResendCodeControl";

interface OtpVerificationFormProps {
  channel?: "email" | "phone";
  email: string;
  digits: string[];
  onDigitsChange: (next: string[]) => void;
  name: string;
  onNameChange: (value: string) => void;
  showNameField: boolean;
  resendSecondsLeft: number;
  expiresSecondsLeft: number;
  busy: boolean;
  resending: boolean;
  error: string | null;
  infoMessage: string | null;
  debugCode?: string | null;
  onVerify: (codeOverride?: string) => void;
  onResend: () => void;
  onChangeEmail: () => void;
}

function formatExpiry(seconds: number): string {
  if (seconds <= 0) return "Expired";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function OtpVerificationForm({
  channel = "email",
  email,
  digits,
  onDigitsChange,
  name,
  onNameChange,
  showNameField,
  resendSecondsLeft,
  expiresSecondsLeft,
  busy,
  resending,
  error,
  infoMessage,
  debugCode,
  onVerify,
  onResend,
  onChangeEmail,
}: OtpVerificationFormProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const joinedCode = digits.join("");
  const isComplete = joinedCode.length === 6;

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const applyPastedOrMultiDigits = (startIndex: number, raw: string) => {
    const clean = raw.replace(/\D+/g, "");
    if (!clean) return;
    const next = [...digits];
    if (clean.length >= 6) {
      for (let i = 0; i < 6; i++) {
        next[i] = clean[i] || "";
      }
      onDigitsChange(next);
      inputRefs.current[5]?.focus();
      if (!busy && !showNameField) {
        onVerify(next.join(""));
      }
      return;
    }

    let cursor = startIndex;
    for (let i = 0; i < clean.length && cursor < 6; i++) {
      next[cursor] = clean[i];
      cursor++;
    }
    onDigitsChange(next);
    const focusIdx = Math.min(5, cursor);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleChange = (index: number, value: string) => {
    const clean = value.replace(/\D+/g, "");
    if (clean.length === 0) {
      const next = [...digits];
      next[index] = "";
      onDigitsChange(next);
      return;
    }

    if (clean.length > 1) {
      applyPastedOrMultiDigits(index, clean);
      return;
    }

    const next = [...digits];
    next[index] = clean;
    onDigitsChange(next);
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[index]) {
        const next = [...digits];
        next[index] = "";
        onDigitsChange(next);
      } else if (index > 0) {
        const next = [...digits];
        next[index - 1] = "";
        onDigitsChange(next);
        inputRefs.current[index - 1]?.focus();
      }
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (index: number, e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text");
    applyPastedOrMultiDigits(index, pasted);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isComplete && !busy) {
      onVerify();
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={onChangeEmail}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {channel === "phone" ? "Change Mobile Number" : "Change Email"}
      </button>

      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
        {channel === "phone" ? "Verify Your Mobile Number" : "Verify Your Email"}
      </h1>
      <p className="mt-1.5 text-sm leading-6 text-slate-600">
        We&apos;ve sent a 6-digit verification code to{" "}
        <span className="font-semibold text-slate-900">{email}</span>.
      </p>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          Code expires in{" "}
          <span
            className={`font-semibold tabular-nums ${
              expiresSecondsLeft <= 0 ? "text-red-600" : "text-slate-700"
            }`}
          >
            {formatExpiry(expiresSecondsLeft)}
          </span>
        </span>
        <span>Single-use code</span>
      </div>

      {infoMessage && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
          {infoMessage}
        </div>
      )}

      {debugCode && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-semibold">Sandbox Mail Mode (log):</span> verification code is{" "}
              <code className="rounded bg-white px-2 py-0.5 font-mono text-sm font-bold tracking-widest text-amber-950 ring-1 ring-amber-200">
                {debugCode}
              </code>
            </div>
            <button
              type="button"
              onClick={() => applyPastedOrMultiDigits(0, debugCode)}
              className="shrink-0 rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-amber-700"
            >
              Auto-fill
            </button>
          </div>
          <p className="mt-1 text-[11px] text-amber-800">
            Shown only in non-production log/sandbox mode. Never returned when SMTP or production
            mode is active.
          </p>
        </div>
      )}

      <AuthErrorAlert message={error} />

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {/* 6 separate crisp WHITE OTP input boxes */}
        <div>
          <label className="sr-only">6-digit verification code</label>
          <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                autoComplete={index === 0 ? "one-time-code" : "off"}
                aria-label={`Verification digit ${index + 1} of 6`}
                value={digit}
                disabled={busy}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={(e) => handlePaste(index, e)}
                onFocus={(e) => e.currentTarget.select()}
                className={`h-13 w-full rounded-xl border-2 bg-white text-center text-xl font-bold text-slate-900 shadow-xs outline-none transition sm:h-14 sm:text-2xl ${
                  digit
                    ? "border-blue-600 ring-2 ring-blue-100"
                    : "border-slate-300 hover:border-slate-400"
                } focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100 disabled:opacity-60`}
              />
            ))}
          </div>
          <p className="mt-2 text-center text-[11px] text-slate-400">
            Tip: You can paste the full 6-digit code directly into any box.
          </p>
        </div>

        {showNameField && (
          <div>
            <label htmlFor="otp-name" className="block text-xs font-medium text-slate-600">
              Your Name <span className="text-slate-400">(optional for new accounts)</span>
            </label>
            <input
              id="otp-name"
              type="text"
              maxLength={120}
              autoComplete="name"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="e.g., Zubeir"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={busy || !isComplete}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Verifying Code...
            </>
          ) : (
            <>
              Verify &amp; Continue
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        <ResendCodeControl
          secondsLeft={resendSecondsLeft}
          busy={resending || busy}
          onResend={onResend}
        />

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          {channel === "phone"
            ? "No password required • Enter the 6-digit SMS verification code"
            : "No password required • Check Spam/Junk if delayed"}
        </div>
      </form>
    </div>
  );
}
