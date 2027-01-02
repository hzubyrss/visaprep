"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowRight, Check, Mail, Sparkles, Tag } from "lucide-react";

interface EmailEntryFormProps {
  mode?: "login" | "register";
  email: string;
  onEmailChange: (value: string) => void;
  honeypot: string;
  onHoneypotChange: (value: string) => void;
  referralCode?: string;
  onReferralCodeChange?: (value: string) => void;
  couponCode?: string;
  intentBadge?: string | null;
  intentHeading?: string | null;
  submitting: boolean;
  googleSubmitting?: boolean;
  error: string | null;
  onSubmit: () => void;
  onGoogleSignIn?: () => void;
}

export function EmailEntryForm({
  email,
  onEmailChange,
  honeypot,
  onHoneypotChange,
  referralCode = "",
  onReferralCodeChange,
  couponCode = "",
  intentBadge,
  intentHeading,
  submitting,
  googleSubmitting = false,
  error,
  onSubmit,
  onGoogleSignIn,
}: EmailEntryFormProps) {
  const [showReferralInput, setShowReferralInput] = useState(false);
  const isBusy = submitting || googleSubmitting;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        {intentBadge && (
          <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
            <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
            <span>{intentBadge}</span>
          </div>
        )}
        <h1 className="text-[23px] font-extrabold leading-snug tracking-tight text-[#0F172A] sm:text-[24px]">
          {intentHeading || "Welcome to VisaPrepAI"}
        </h1>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">
          Continue in 1 click with Google or receive a 6-digit verification code by email.
        </p>
      </div>

      {couponCode && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
          <Tag className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
          <span>
            Promo code <span className="font-mono font-bold">{couponCode}</span> saved for checkout
          </span>
        </div>
      )}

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

      {onGoogleSignIn && (
        <>
          <button
            type="button"
            onClick={onGoogleSignIn}
            disabled={isBusy}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-[#CBD5E1] bg-white px-4 text-[15px] font-bold text-[#0F172A] shadow-2xs transition hover:border-[#94A3B8] hover:bg-[#F8FAFC] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {googleSubmitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#2563EB] border-t-transparent" />
                Connecting to Google...
              </>
            ) : (
              <>
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.54-5.17 3.54-8.97z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                  />
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <div className="relative flex items-center py-0.5">
            <div className="flex-grow border-t border-slate-200" />
            <span className="mx-3 shrink-0 text-[11.5px] font-semibold uppercase tracking-wider text-slate-400">
              Or continue with Email OTP
            </span>
            <div className="flex-grow border-t border-slate-200" />
          </div>
        </>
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
            required
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="name@example.com"
            disabled={isBusy}
            className="h-12 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 pl-11 pr-4 text-base font-medium text-[#0F172A] shadow-2xs transition placeholder:font-normal placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15 disabled:opacity-60 sm:text-sm"
          />
        </div>
      </div>

      {referralCode && onReferralCodeChange && (
        <div>
          {!showReferralInput ? (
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
          ) : (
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
                  Done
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
                disabled={isBusy}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-base font-mono uppercase tracking-wider text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15 sm:text-xs"
              />
            </div>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={isBusy}
        className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] px-4 text-[15px] font-bold text-white shadow-[0_6px_18px_rgba(37,99,235,0.24)] transition hover:from-[#1D4ED8] hover:to-[#1E40AF] focus:outline-none focus:ring-3 focus:ring-[#2563EB]/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Sending 6-digit code...
          </>
        ) : (
          <>
            Continue with Email
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      {/* Compact Value Strip */}
      <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] px-3.5 py-2.5 text-center text-xs text-[#475569]">
        <span className="inline-flex items-center justify-center gap-1.5 font-medium">
          <Sparkles className="h-3.5 w-3.5 text-[#0D9488]" />
          Includes 1 Free 3-Minute AI Voice Diagnostic &bull; 11 Languages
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
