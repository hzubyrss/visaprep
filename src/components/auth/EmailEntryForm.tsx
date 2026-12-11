"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";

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
}: EmailEntryFormProps) {
  const isRegister = mode === "register";
  const [showReferralInput, setShowReferralInput] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-[22px]">
          {isRegister ? "Create free account" : "Welcome back"}
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          {isRegister
            ? "Enter your email to get a 6-digit verification code."
            : "Enter your email for a 6-digit sign-in code."}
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

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <div>
        <label htmlFor="otp-email" className="block text-xs font-semibold text-[#334155]">
          Email address
        </label>
        <div className="relative mt-1.5">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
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
            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-3.5 text-base text-[#0F172A] transition placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 disabled:opacity-60 sm:text-sm"
          />
        </div>
      </div>

      {isRegister && onReferralCodeChange && (
        <div>
          {referralCode && !showReferralInput ? (
            <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-800">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Partner code <span className="font-mono">{referralCode}</span> applied
              </span>
              <button
                type="button"
                onClick={() => setShowReferralInput(true)}
                className="font-semibold text-emerald-700 hover:underline"
              >
                Edit
              </button>
            </div>
          ) : showReferralInput ? (
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="otp-referral" className="text-xs font-semibold text-[#64748B]">
                  Referral code
                </label>
                <button
                  type="button"
                  onClick={() => setShowReferralInput(false)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  Hide
                </button>
              </div>
              <input
                id="otp-referral"
                name="referral_code"
                type="text"
                maxLength={32}
                value={referralCode}
                onChange={(e) => onReferralCodeChange(e.target.value.toUpperCase())}
                placeholder="VISAXXXXXX"
                disabled={submitting}
                className="mt-1 h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-base font-mono uppercase tracking-wider text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 sm:text-xs"
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowReferralInput(true)}
              className="text-xs font-medium text-[#64748B] transition hover:text-[#2563EB]"
            >
              Have a referral code?
            </button>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Sending code...
          </>
        ) : (
          <>
            Continue
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      <p className="pt-1 text-center text-[11.5px] leading-relaxed text-[#94A3B8]">
        By continuing, you confirm you are 18+ and agree to our{" "}
        <Link href="/legal/terms" className="text-[#64748B] underline-offset-2 hover:underline">
          Terms
        </Link>{" "}
        &amp;{" "}
        <Link href="/legal/privacy" className="text-[#64748B] underline-offset-2 hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
