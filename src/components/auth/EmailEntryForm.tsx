"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowRight, Check, Mail, Sparkles } from "lucide-react";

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
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight text-[#0F172A] sm:text-[25px]">
          {isRegister ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">
          {isRegister
            ? "Start practicing visa interviews with an instant 6-digit email code."
            : "Enter your email and we’ll send a 6-digit sign-in code."}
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
        <label htmlFor="otp-email" className="block text-[13px] font-semibold text-[#1E293B]">
          Email address
        </label>
        <div className="relative mt-2">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3B8]" />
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
            placeholder="name@example.com"
            disabled={submitting}
            className="h-12 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 pl-11 pr-4 text-base font-medium text-[#0F172A] shadow-2xs transition placeholder:font-normal placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15 disabled:opacity-60 sm:text-sm"
          />
        </div>
      </div>

      {isRegister && onReferralCodeChange && (
        <div>
          {referralCode && !showReferralInput ? (
            <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-800">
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
                <label htmlFor="otp-referral" className="text-xs font-semibold text-[#475569]">
                  Partner / Referral code
                </label>
                <button
                  type="button"
                  onClick={() => setShowReferralInput(false)}
                  className="text-xs font-medium text-slate-400 hover:text-slate-600"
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
                className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-base font-mono uppercase tracking-wider text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15 sm:text-xs"
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowReferralInput(true)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] transition hover:text-[#2563EB]"
            >
              Have a referral code?
            </button>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] px-4 text-[15px] font-bold text-white shadow-[0_6px_18px_rgba(37,99,235,0.24)] transition hover:from-[#1D4ED8] hover:to-[#1E40AF] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Sending 6-digit code...
          </>
        ) : (
          <>
            {isRegister ? "Create Free Account" : "Continue with Email"}
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      {/* Compact Value Strip (Fills Mobile Hierarchy Without Bloat) */}
      <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] px-3.5 py-2.5 text-center text-xs text-[#475569]">
        <span className="inline-flex items-center justify-center gap-1.5 font-medium">
          <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
          US, UK, Canada, Australia &amp; Schengen AI Mock Practice
        </span>
      </div>

      <p className="text-center text-[12px] leading-relaxed text-[#64748B]">
        By continuing, you confirm you are 18+ and agree to our{" "}
        <Link href="/legal/terms" className="font-medium text-[#334155] underline-offset-2 hover:underline">
          Terms
        </Link>{" "}
        &amp;{" "}
        <Link href="/legal/privacy" className="font-medium text-[#334155] underline-offset-2 hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
