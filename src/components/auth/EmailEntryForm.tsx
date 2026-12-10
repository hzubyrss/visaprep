"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, Mail, Phone, ShieldCheck } from "lucide-react";
import { AuthErrorAlert } from "./AuthErrorAlert";

export type OtpChannel = "email" | "phone";

const DIAL_CODES = [
  { code: "+92", label: "PK +92 (Pakistan)" },
  { code: "+91", label: "IN +91 (India)" },
  { code: "+880", label: "BD +880 (Bangladesh)" },
  { code: "+971", label: "AE +971 (UAE)" },
  { code: "+966", label: "SA +966 (Saudi Arabia)" },
  { code: "+44", label: "UK +44 (United Kingdom)" },
  { code: "+1", label: "US/CA +1 (USA & Canada)" },
  { code: "+63", label: "PH +63 (Philippines)" },
  { code: "+234", label: "NG +234 (Nigeria)" },
  { code: "+20", label: "EG +20 (Egypt)" },
];

interface EmailEntryFormProps {
  channel: OtpChannel;
  onChannelChange: (channel: OtpChannel) => void;
  email: string;
  onEmailChange: (value: string) => void;
  countryCode: string;
  onCountryCodeChange: (value: string) => void;
  phoneNumber: string;
  onPhoneNumberChange: (value: string) => void;
  acceptTerms: boolean;
  onAcceptTermsChange: (checked: boolean) => void;
  honeypot: string;
  onHoneypotChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  busy: boolean;
  error: string | null;
  mode: "login" | "register";
  referralCode?: string;
  onReferralCodeChange?: (value: string) => void;
}

export function EmailEntryForm({
  channel,
  onChannelChange,
  email,
  onEmailChange,
  countryCode,
  onCountryCodeChange,
  phoneNumber,
  onPhoneNumberChange,
  acceptTerms,
  onAcceptTermsChange,
  honeypot,
  onHoneypotChange,
  onSubmit,
  busy,
  error,
  mode,
  referralCode = "",
  onReferralCodeChange,
}: EmailEntryFormProps) {
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const cleanedPhone = phoneNumber.replace(/[^\d]/g, "");
  const isValidPhone = cleanedPhone.length >= 7 && cleanedPhone.length <= 15;
  const canSubmit = channel === "email" ? isValidEmail : isValidPhone;

  return (
    <div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-[#0F172A]">
        {mode === "register" ? "Create your VisaPrep account" : "Sign in to VisaPrep"}
      </h1>
      <p className="mt-1.5 text-sm leading-6 text-slate-600">
        Receive a 6-digit passwordless verification code by email or mobile number.
      </p>

      {/* Email vs Mobile OTP Segmented Switcher */}
      <div className="mt-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => onChannelChange("email")}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
            channel === "email"
              ? "bg-white text-[#1E3A8A] shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Mail className="h-3.5 w-3.5" />
          Email OTP
        </button>
        <button
          type="button"
          onClick={() => onChannelChange("phone")}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
            channel === "phone"
              ? "bg-white text-[#1E3A8A] shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Phone className="h-3.5 w-3.5" />
          Mobile OTP
        </button>
      </div>

      <AuthErrorAlert message={error} />

      <form onSubmit={onSubmit} className="mt-5 space-y-5" noValidate>
        {/* Invisible anti-bot honeypot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="vp-website-field">Website</label>
          <input
            id="vp-website-field"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => onHoneypotChange(e.target.value)}
          />
        </div>

        {channel === "email" ? (
          <div>
            <label htmlFor="otp-email" className="block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
              <input
                id="otp-email"
                name="email"
                type="email"
                required
                autoFocus
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        ) : (
          <div>
            <label htmlFor="otp-phone" className="block text-sm font-medium text-slate-700">
              Mobile Number
            </label>
            <div className="mt-1.5 grid grid-cols-12 gap-2">
              <select
                aria-label="Country dial code"
                value={countryCode}
                onChange={(e) => onCountryCodeChange(e.target.value)}
                className="col-span-5 rounded-xl border border-slate-300 bg-white px-2.5 py-3 text-xs font-medium text-slate-900 outline-none transition focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100"
              >
                {DIAL_CODES.map((d) => (
                  <option key={d.label} value={d.code}>
                    {d.label}
                  </option>
                ))}
              </select>
              <div className="relative col-span-7">
                <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="otp-phone"
                  name="phone_number"
                  type="tel"
                  required
                  autoFocus
                  autoComplete="tel-national"
                  inputMode="tel"
                  value={phoneNumber}
                  onChange={(e) => onPhoneNumberChange(e.target.value)}
                  placeholder="3001234567"
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#1E3A8A] focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </div>
        )}

        {onReferralCodeChange && (
          <div>
            <label
              htmlFor="otp-referral"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Referral Code (Optional)
            </label>
            <input
              id="otp-referral"
              name="referral_code"
              type="text"
              value={referralCode}
              onChange={(e) => onReferralCodeChange(e.target.value.toUpperCase())}
              placeholder="VISAXXXXXX"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 font-mono text-xs uppercase text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#1E3A8A] focus:bg-white"
            />
          </div>
        )}

        <label className="flex items-start gap-2.5 text-xs leading-5 text-slate-600">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => onAcceptTermsChange(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
          />
          <span>
            I confirm I am 18+ and accept the{" "}
            <Link href="/legal/terms" className="font-medium text-[#1E3A8A] hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/legal/privacy" className="font-medium text-[#1E3A8A] hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <button
          type="submit"
          disabled={busy || !canSubmit || !acceptTerms}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#172E6E] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Verification Code...
            </>
          ) : (
            <>
              Send Verification Code
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
            No password required
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#1E3A8A]" />
            Encrypted HttpOnly session
          </span>
        </div>
      </form>
    </div>
  );
}
