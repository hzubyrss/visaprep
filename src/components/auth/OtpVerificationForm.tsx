"use client";

import {
  ClipboardEvent,
  KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { RefreshCw } from "lucide-react";

interface OtpVerificationFormProps {
  destinationLabel: string;
  resendSecondsLeft: number;
  expiresSecondsLeft: number;
  verifying: boolean;
  resending: boolean;
  error: string | null;
  infoMessage: string | null;
  debugCode?: string | null;
  onChangeDestination: () => void;
  onResend: () => void;
  onVerify: (code: string) => void;
}

function formatMMSS(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function OtpVerificationForm({
  destinationLabel,
  resendSecondsLeft,
  expiresSecondsLeft,
  verifying,
  resending,
  error,
  infoMessage,
  debugCode,
  onChangeDestination,
  onResend,
  onVerify,
}: OtpVerificationFormProps) {
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const lastAutoSubmitted = useRef<string>("");
  const onVerifyRef = useRef(onVerify);

  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  const code = useMemo(() => digits.join(""), [digits]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (error) {
      lastAutoSubmitted.current = "";
    }
  }, [error]);

  useEffect(() => {
    if (
      code.length === 6 &&
      /^\d{6}$/.test(code) &&
      !verifying &&
      lastAutoSubmitted.current !== code
    ) {
      lastAutoSubmitted.current = code;
      onVerifyRef.current(code);
    }
  }, [code, verifying]);

  const applyPastedString = (raw: string) => {
    const clean = raw.replace(/\D/g, "").slice(0, 6);
    if (!clean) return;
    const next = ["", "", "", "", "", ""];
    for (let i = 0; i < clean.length; i++) {
      next[i] = clean[i];
    }
    setDigits(next);
    const focusIndex = Math.min(clean.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleDigitChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    if (clean.length > 1) {
      applyPastedString(clean);
      return;
    }

    const next = [...digits];
    next[index] = clean;
    setDigits(next);

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[index]) {
        const next = [...digits];
        next[index] = "";
        setDigits(next);
      } else if (index > 0) {
        const next = [...digits];
        next[index - 1] = "";
        setDigits(next);
        inputRefs.current[index - 1]?.focus();
      }
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
      e.preventDefault();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
      e.preventDefault();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text");
    applyPastedString(pasted);
  };

  const handleResendClick = () => {
    setDigits(["", "", "", "", "", ""]);
    lastAutoSubmitted.current = "";
    onResend();
    setTimeout(() => inputRefs.current[0]?.focus(), 50);
  };

  const expired = expiresSecondsLeft <= 0;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-[22px]">
          Enter 6-digit code
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Sent to <span className="font-semibold text-[#0F172A] break-all">{destinationLabel}</span>{" "}
          &middot;{" "}
          <button
            type="button"
            onClick={onChangeDestination}
            disabled={verifying}
            className="font-semibold text-[#2563EB] hover:underline"
          >
            Change
          </button>
        </p>
      </div>

      {infoMessage && (
        <div
          role="status"
          className="rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2 text-xs font-semibold text-[#0D9488]"
        >
          {infoMessage}
        </div>
      )}

      {debugCode && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900">
          Dev OTP: <strong className="font-mono text-sm">{debugCode}</strong>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={6}
            aria-label={`Digit ${index + 1}`}
            value={digit}
            disabled={verifying}
            onChange={(e) => handleDigitChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className="h-12 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-center font-mono text-lg font-bold text-[#0F172A] transition focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 disabled:opacity-50"
          />
        ))}
      </div>

      <button
        type="button"
        disabled={verifying || code.length !== 6}
        onClick={() => onVerify(code)}
        className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {verifying ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Verifying...
          </>
        ) : (
          "Verify & Continue"
        )}
      </button>

      <div className="flex items-center justify-between pt-1 text-xs text-[#64748B]">
        <span>{expired ? "Code expired" : `Expires in ${formatMMSS(expiresSecondsLeft)}`}</span>
        <button
          type="button"
          onClick={handleResendClick}
          disabled={resending || verifying || resendSecondsLeft > 0}
          className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
        >
          <RefreshCw className={`h-3 w-3 ${resending ? "animate-spin" : ""}`} />
          {resendSecondsLeft > 0
            ? `Resend in ${resendSecondsLeft}s`
            : resending
              ? "Sending..."
              : "Resend code"}
        </button>
      </div>
    </div>
  );
}
