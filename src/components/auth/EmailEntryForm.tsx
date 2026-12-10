"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, ShieldCheck } from "lucide-react";

interface EmailEntryFormProps {
  mode: "login" | "register";
  email: string;
  onEmailChange: (value: string) => void;
  honeypot: string;
  onHoneypotChange: (value: string) => void;
  referralCode?: string;
  onReferralCodeChange?: (value: string) => void;
  submitting: boolean;
  error: string | null;
  onSubmit: () => void;
  alternateHref: string;
  alternateLabel: string;
  alternatePrefix: string;
}

export function EmailEntryForm({
  mode,
  email,
  onEmailChange,
  honeypot,
  onHoneypotChange,
  referralCode = "",
  onReferralCodeChange,
  submitting,
  error,
  onSubmit,
  alternateHref,
  alternateLabel,
  alternatePrefix,
}: EmailEntryFormProps) {
  const [acceptedPolicy, setAcceptedPolicy] = useState(true);
  const [localError, setLocalError] = useState<string | null>(null);

  const isRegister = mode === "register";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    if (isRegister && !acceptedPolicy) {
      setLocalError("Please confirm you are 18+ and accept the Terms & Privacy Policy.");
      return;
    }

    onSubmit();
  };

  const displayError = localError || error;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
          <Mail className="h-3.5 w-3.5" />
          Passwordless Email Verification
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A]">
          {isRegister ? "Create your free VisaPrep account" : "Sign in to VisaPrep"}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
          {isRegister
            ? "Enter your email to receive a 6-digit verification code and start with 4 free practice credits."
            : "Enter your email address to receive a one-time 6-digit login code — no password needed."}
        </p>
      </div>

      {/* Hidden anti-spam honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="vp_website">Website</label>
        <input
          id="vp_website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => onHoneypotChange(e.target.value)}
        />
      </div>

      {displayError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {displayError}
        </div>
      )}

      <div>
        <label htmlFor="otp-email" className="block text-sm font-semibold text-[#0F172A]">
          Email Address
        </label>
        <div className="relative mt-1.5">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            id="otp-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoFocus
            required
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="you@example.com"
            disabled={submitting}
            className="w-full rounded-xl border border-[#CBD5E1] bg-white py-3 pl-10 pr-4 text-sm text-[#0F172A] shadow-xs transition placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 disabled:opacity-60"
          />
        </div>
      </div>

      {isRegister && onReferralCodeChange && (
        <div>
          <label
            htmlFor="otp-referral"
            className="block text-xs font-semibold uppercase tracking-wide text-[#64748B]"
          >
            Referral Code (Optional)
          </label>
          <input
            id="otp-referral"
            name="referral_code"
            type="text"
            maxLength={32}
            value={referralCode}
            onChange={(e) => onReferralCodeChange(e.target.value.toUpperCase())}
            placeholder="VISAXXXXXX"
            disabled={submitting}
            className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-mono tracking-wider text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
      )}

      {isRegister && (
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#64748B]">
          <input
            type="checkbox"
            checked={acceptedPolicy}
            onChange={(e) => setAcceptedPolicy(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
          />
          <span>
            I confirm I am 18+ and accept the{" "}
            <Link href="/legal/terms" className="font-semibold text-[#2563EB] hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/legal/privacy" className="font-semibold text-[#2563EB] hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Sending 6-Digit Code...
          </>
        ) : (
          <>
            Send Verification Code
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#64748B]">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
          Email OTP only — no password
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
          Encrypted HttpOnly session
        </span>
      </div>

      <p className="text-center text-sm text-[#64748B]">
        {alternatePrefix}{" "}
        <Link href={alternateHref} className="font-semibold text-[#2563EB] hover:underline">
          {alternateLabel}
        </Link>
      </p>
    </form>
  );
}
