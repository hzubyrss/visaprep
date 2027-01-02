"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { AffiliateApiError, affiliateClient } from "@/lib/affiliate-client";
import type { AffiliateBrandTheme, AffiliateProgramInfo } from "@/lib/affiliate-types";
import { trackAffiliateSignupCompleted } from "@/lib/analytics";
import { AffiliatePortalFooter, AffiliatePortalHeader } from "./AffiliatePortalChrome";

const COUNTRY_OPTIONS = [
  { code: "US", label: "United States (+1)", dial: "+1" },
  { code: "GB", label: "United Kingdom (+44)", dial: "+44" },
  { code: "PK", label: "Pakistan (+92)", dial: "+92" },
  { code: "IN", label: "India (+91)", dial: "+91" },
  { code: "CA", label: "Canada (+1)", dial: "+1" },
  { code: "AU", label: "Australia (+61)", dial: "+61" },
  { code: "AE", label: "United Arab Emirates (+971)", dial: "+971" },
  { code: "SA", label: "Saudi Arabia (+966)", dial: "+966" },
  { code: "DE", label: "Germany (+49)", dial: "+49" },
  { code: "NG", label: "Nigeria (+234)", dial: "+234" },
  { code: "PH", label: "Philippines (+63)", dial: "+63" },
  { code: "BD", label: "Bangladesh (+880)", dial: "+880" },
];

const PLATFORM_OPTIONS = [
  "YouTube Channel",
  "Instagram / Reels",
  "TikTok",
  "Educational Website / SEO Blog",
  "Study-Abroad / Coaching Academy",
  "LinkedIn / Newsletter",
  "Telegram / WhatsApp / Discord Community",
  "Other",
];

const PROMO_METHOD_OPTIONS = [
  "Video Tutorials & Reviews",
  "SEO Articles & Comparison Guides",
  "Student / Client Recommendations",
  "Email Newsletter Campaigns",
  "Social Media Short-Form Content",
  "Webinars & Workshops",
];

export function AffiliateRegisterView({ theme }: { theme: AffiliateBrandTheme }) {
  const router = useRouter();
  const [program, setProgram] = useState<AffiliateProgramInfo | null>(null);
  const [loadingProgram, setLoadingProgram] = useState(true);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("US");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [marketingPlatform, setMarketingPlatform] = useState(PLATFORM_OPTIONS[0]);
  const [promotionalMethod, setPromotionalMethod] = useState(PROMO_METHOD_OPTIONS[0]);
  const [promotionDescription, setPromotionDescription] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [debugOtp, setDebugOtp] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await affiliateClient.getProgram();
        if (active) setProgram(data);
      } catch {
        // Keep defaults
      } finally {
        if (active) setLoadingProgram(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, []);

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    if (!fullName.trim() || !email.trim() || !phoneNumber.trim() || !websiteUrl.trim()) {
      setError("Please complete all required applicant and channel fields.");
      return;
    }
    if (promotionDescription.trim().length < 15) {
      setError("Please provide a brief description (at least 15 characters) of how you plan to promote the platform.");
      return;
    }
    if (!acceptTerms) {
      setError("Please accept the Affiliate Program Terms & Conditions to continue.");
      return;
    }

    setBusy(true);
    try {
      const res = await affiliateClient.requestOtp(email.trim(), "register", otpSent);
      setOtpSent(true);
      setInfoMessage(res.message);
      if (res.debug_code) setDebugOtp(res.debug_code);
    } catch (err) {
      setError(err instanceof AffiliateApiError ? err.message : "Could not send verification code.");
    } finally {
      setBusy(false);
    }
  }

  async function handleCompleteRegistration(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await affiliateClient.register({
        full_name: fullName.trim(),
        email: email.trim(),
        otp_code: otpCode.trim(),
        country_code: countryCode,
        phone_number: phoneNumber.trim(),
        website_or_social_url: websiteUrl.trim(),
        marketing_platform: marketingPlatform,
        promotional_method: promotionalMethod,
        promotion_description: promotionDescription.trim(),
        accept_terms: acceptTerms,
      });
      trackAffiliateSignupCompleted(marketingPlatform);
      router.push("/affiliate/dashboard");
    } catch (err) {
      setError(err instanceof AffiliateApiError ? err.message : "Registration failed.");
    } finally {
      setBusy(false);
    }
  }

  const registrationEnabled = program?.registration_enabled ?? true;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-[#0F172A]">
      <AffiliatePortalHeader theme={theme} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="border-b border-slate-100 pb-5">
            <span className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${theme.badgeClass}`}>
              {theme.brandName} Partner Application
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight">
              Apply to Join the {theme.brandName} Affiliate Program
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              All partner applications undergo manual review. Default commission is{" "}
              <strong>{program?.default_commission_percent ?? 20}%</strong>, subject to your
              approved partner agreement.
            </p>
          </div>

          {!loadingProgram && !registrationEnabled ? (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
              <p className="font-bold">Partner Applications Temporarily Closed</p>
              <p className="mt-1">
                New affiliate registrations for {theme.brandName} are currently paused by the
                administrator. Existing partners can continue to{" "}
                <Link href="/affiliate/login" rel="nofollow" className="font-bold underline">
                  sign in here
                </Link>
                .
              </p>
            </div>
          ) : (
            <form
              onSubmit={otpSent ? handleCompleteRegistration : handleSendOtp}
              className="mt-6 space-y-5"
            >
              {error && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-800">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {infoMessage && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <p>{infoMessage}</p>
                    {debugOtp && (
                      <p className="mt-1 font-mono text-xs">Local Dev OTP: {debugOtp}</p>
                    )}
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    disabled={otpSent}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ali Raza"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Partner Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    disabled={otpSent}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="partner@yourdomain.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">Country *</label>
                  <select
                    value={countryCode}
                    disabled={otpSent}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                  >
                    {COUNTRY_OPTIONS.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    disabled={otpSent}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="300 1234567"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700">
                    Website or Social Media Profile URL *
                  </label>
                  <input
                    type="url"
                    required
                    disabled={otpSent}
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://youtube.com/@yourchannel"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Primary Marketing Platform *
                  </label>
                  <select
                    value={marketingPlatform}
                    disabled={otpSent}
                    onChange={(e) => setMarketingPlatform(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                  >
                    {PLATFORM_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Expected Promotional Method *
                  </label>
                  <select
                    value={promotionalMethod}
                    disabled={otpSent}
                    onChange={(e) => setPromotionalMethod(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                  >
                    {PROMO_METHOD_OPTIONS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700">
                    How Will You Promote {theme.brandName}? *
                  </label>
                  <textarea
                    rows={3}
                    required
                    disabled={otpSent}
                    value={promotionDescription}
                    onChange={(e) => setPromotionDescription(e.target.value)}
                    placeholder={`Describe your audience, traffic sources, and how you plan to introduce ${theme.brandName}...`}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  disabled={otpSent}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300"
                />
                <span>
                  I have read and accept the{" "}
                  <Link href="/affiliate" target="_blank" className="font-bold underline">
                    {theme.brandName} Affiliate Terms &amp; Conditions
                  </Link>
                  , including manual approval, net pre-tax commission calculation, and anti-fraud
                  policies.
                </span>
              </label>

              {otpSent && (
                <div className={`rounded-xl border p-4 ${theme.accentBgClass}`}>
                  <label className="block text-xs font-extrabold text-[#0F172A]">
                    Enter 6-Digit Email Verification Code Sent to {email}
                  </label>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D+/g, ""))}
                      placeholder="123456"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-center font-mono text-lg font-extrabold tracking-widest sm:w-48"
                    />
                    <button
                      type="button"
                      disabled={busy}
                      onClick={(e) => void handleSendOtp(e)}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Resend Code
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        setOtpSent(false);
                        setOtpCode("");
                      }}
                      className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500">
                  Already applied?{" "}
                  <Link href="/affiliate/login" rel="nofollow" className={`font-bold underline ${theme.primaryTextClass}`}>
                    Sign in to Partner Portal
                  </Link>
                </p>

                <button
                  type="submit"
                  disabled={busy}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold text-white shadow-sm transition disabled:opacity-60 ${theme.primaryBgClass} ${theme.primaryHoverClass}`}
                >
                  <span>
                    {busy
                      ? "Processing..."
                      : otpSent
                        ? "Verify Email & Submit Application"
                        : "Verify Email with 6-Digit Code"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <AffiliatePortalFooter theme={theme} />
    </div>
  );
}

export function AffiliateLoginView({ theme }: { theme: AffiliateBrandTheme }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [debugOtp, setDebugOtp] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  async function handleRequestOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);
    setBusy(true);
    try {
      const res = await affiliateClient.requestOtp(email.trim(), "login", otpSent);
      setOtpSent(true);
      setInfoMessage(res.message);
      if (res.debug_code) setDebugOtp(res.debug_code);
    } catch (err) {
      setError(err instanceof AffiliateApiError ? err.message : "Unable to send verification code.");
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifyLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await affiliateClient.login(email.trim(), otpCode.trim());
      router.push("/affiliate/dashboard");
    } catch (err) {
      setError(err instanceof AffiliateApiError ? err.message : "Invalid verification code.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-[#0F172A]">
      <AffiliatePortalHeader theme={theme} />

      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-12 sm:px-6">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-white ${theme.primaryBgClass}`}
            >
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-extrabold">{theme.brandName} Partner Login</h1>
              <p className="text-xs text-slate-500">Passwordless 6-digit Email OTP verification</p>
            </div>
          </div>

          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-800">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {infoMessage && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
              <p>{infoMessage}</p>
              {debugOtp && <p className="mt-1 font-mono">Local Dev OTP: {debugOtp}</p>}
            </div>
          )}

          <form
            onSubmit={otpSent ? handleVerifyLogin : handleRequestOtp}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700">Partner Email</label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  disabled={otpSent}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="partner@yourdomain.com"
                  className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3.5 text-sm focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                />
              </div>
            </div>

            {otpSent && (
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  6-Digit Verification Code
                </label>
                <div className="relative mt-1.5">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D+/g, ""))}
                    placeholder="123456"
                    className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3.5 font-mono text-base font-extrabold tracking-widest focus:border-slate-900 focus:outline-none"
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={(e) => void handleRequestOtp(e)}
                    className="font-bold text-slate-700 hover:underline"
                  >
                    Resend code
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtpCode("");
                    }}
                    className="text-slate-500 hover:underline"
                  >
                    Change email
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold text-white shadow-sm transition disabled:opacity-60 ${theme.primaryBgClass} ${theme.primaryHoverClass}`}
            >
              <span>
                {busy
                  ? "Verifying..."
                  : otpSent
                    ? "Sign In to Partner Dashboard"
                    : "Send 6-Digit Login Code"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
            New to the {theme.brandName} Affiliate Program?{" "}
            <Link href="/affiliate/register" rel="nofollow" className={`font-bold underline ${theme.primaryTextClass}`}>
              Apply now
            </Link>
          </p>
        </div>
      </main>

      <AffiliatePortalFooter theme={theme} />
    </div>
  );
}
