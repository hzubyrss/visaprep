"use client";

import {
  ClipboardEvent,
  KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { MailCheck, RefreshCw } from "lucide-react";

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
  const verifyingRef = useRef(verifying);
  const prevVerifyingRef = useRef(verifying);

  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  useEffect(() => {
    verifyingRef.current = verifying;
  }, [verifying]);

  const code = useMemo(() => digits.join(""), [digits]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Auto-fill from same-browser email "Copy Code" click via BroadcastChannel
  useEffect(() => {
    if (typeof window === "undefined" || !("BroadcastChannel" in window)) return;
    let channel: BroadcastChannel | null = null;
    try {
      channel = new BroadcastChannel("visaprep_otp_autofill");
      channel.onmessage = (event) => {
        const incoming = typeof event.data?.code === "string" ? event.data.code.replace(/\D/g, "").slice(0, 6) : "";
        if (event.data?.type === "OTP_CLIPBOARD_READY" && incoming.length === 6 && !verifyingRef.current) {
          const next = incoming.split("");
          setDigits(next);
        }
      };
    } catch {
      // ignore unsupported environments
    }
    return () => {
      try {
        channel?.close();
      } catch {}
    };
  }, []);

  // When an attempt finishes with an error, clear the 6 boxes once so the user can enter a fresh code
  // without ever re-submitting the failed 6-digit code in a loop.
  useEffect(() => {
    if (prevVerifyingRef.current && !verifying && error) {
      setDigits(["", "", "", "", "", ""]);
      lastAutoSubmitted.current = "";
      setTimeout(() => inputRefs.current[0]?.focus(), 50);
    }
    prevVerifyingRef.current = verifying;
  }, [verifying, error]);

  // Only auto-submit when `code` itself transitions to 6 digits via typing/pasting
  useEffect(() => {
    if (
      code.length === 6 &&
      /^\d{6}$/.test(code) &&
      !verifyingRef.current &&
      lastAutoSubmitted.current !== code
    ) {
      lastAutoSubmitted.current = code;
      onVerifyRef.current(code);
    }
  }, [code]);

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
    <div className="space-y-5">
      <div>
        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
          <MailCheck className="h-5 w-5" />
        </div>
        <h1 className="text-[24px] font-extrabold tracking-tight text-[#0F172A]">
          Check your email
        </h1>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">
          Enter the 6-digit code sent to{" "}
          <span className="font-semibold text-[#0F172A] break-all">{destinationLabel}</span>{" "}
          <button
            type="button"
            onClick={onChangeDestination}
            disabled={verifying}
            className="ml-1 font-semibold text-[#2563EB] hover:underline"
          >
            Change
          </button>
        </p>
      </div>

      {infoMessage && (
        <div
          role="status"
          className="rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2.5 text-xs font-semibold text-[#0D9488]"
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
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={6}
            aria-label={`Digit ${index + 1}`}
            value={digit}
            disabled={verifying}
            onChange={(e) => handleDigitChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className="h-13 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-center font-mono text-xl font-extrabold text-[#0F172A] shadow-2xs transition focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15 disabled:opacity-50"
          />
        ))}
      </div>

      <button
        type="button"
        disabled={verifying || code.length !== 6}
        onClick={() => onVerify(code)}
        className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] px-4 text-[15px] font-bold text-white shadow-[0_6px_18px_rgba(37,99,235,0.24)] transition hover:from-[#1D4ED8] hover:to-[#1E40AF] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/30 disabled:cursor-not-allowed disabled:opacity-50"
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
