"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { ApiError } from "@/lib/api";
import { trackAuthCompleted, trackOtpRequested } from "@/lib/analytics";
import { useAuth } from "@/lib/auth-context";
import { clearPendingReferral, loadPendingReferral } from "@/lib/referral";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { AuthRedirectGuard, resolveSafeNextPath } from "./AuthRedirectGuard";
import { EmailEntryForm } from "./EmailEntryForm";
import { OtpVerificationForm } from "./OtpVerificationForm";

const FIXED_SCOPE = "visa_interview" as const;
const STORAGE_KEY = "vp_pending_otp_v2";

interface PendingOtpSession {
  mode: "login" | "register";
  email: string;
  resendUntilMs: number;
  expiresUntilMs: number;
  debugCode?: string | null;
}

function savePending(state: PendingOtpSession | null) {
  if (typeof window === "undefined") return;
  try {
    if (!state) {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // ignore storage errors
  }
}

function loadPending(mode: "login" | "register"): PendingOtpSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingOtpSession;
    if (!parsed || parsed.mode !== mode || !parsed.expiresUntilMs || Date.now() > parsed.expiresUntilMs) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function formatOtpError(err: unknown, fallback: string): string {
  if (err instanceof ApiError) {
    if (err.status === 429) {
      return err.message || "Too many requests right now. Please wait a minute and try again.";
    }
    if (err.status >= 500 || err.status === 0) {
      return err.message && !err.message.includes("http")
        ? err.message
        : "Verification email service is busy. Please try again in a moment.";
    }
    return err.message || fallback;
  }
  return fallback;
}

interface EmailOtpFlowProps {
  mode: "login" | "register";
}

export function EmailOtpFlow({ mode }: EmailOtpFlowProps) {
  const router = useRouter();
  const { requestEmailOtp, resendEmailOtp, verifyEmailOtp } = useAuth();

  const [nextParam, setNextParam] = useState<string | null>(null);
  const [hasUrlRef, setHasUrlRef] = useState(false);

  const [step, setStep] = useState<"email" | "verify">("email");
  const [email, setEmail] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [resendUntilMs, setResendUntilMs] = useState(0);
  const [expiresUntilMs, setExpiresUntilMs] = useState(0);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [debugCode, setDebugCode] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resentNotice, setResentNotice] = useState<string | null>(null);
  const didNavigate = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const nxt = params.get("next");
    const refP = (params.get("ref") || "").trim().toUpperCase();
    if (nxt) setNextParam(nxt);

    if (refP) {
      setReferralCode(refP);
      setHasUrlRef(true);
    } else {
      const stored = loadPendingReferral("visaprep");
      if (stored?.code) {
        setReferralCode(stored.code);
        setHasUrlRef(true);
      }
    }

    const pending = loadPending(mode);
    if (pending?.email) {
      setEmail(pending.email);
      setResendUntilMs(pending.resendUntilMs);
      setExpiresUntilMs(pending.expiresUntilMs);
      setDebugCode(pending.debugCode ?? null);
      setStep("verify");
    }
  }, [mode]);

  useEffect(() => {
    if (step !== "verify") return;
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [step]);

  const resendSecondsLeft = Math.max(0, Math.ceil((resendUntilMs - nowMs) / 1000));
  const expiresSecondsLeft = Math.max(0, Math.ceil((expiresUntilMs - nowMs) / 1000));

  const redirectTarget = resolveSafeNextPath(nextParam, "/dashboard");

  const applyTimers = (
    cleanEmail: string,
    meta: { resend_after_seconds?: number; expires_in_seconds?: number; debug_code?: string | null },
  ) => {
    const now = Date.now();
    const nextResend = now + (meta.resend_after_seconds ?? 60) * 1000;
    const nextExpire = now + (meta.expires_in_seconds ?? 600) * 1000;
    setResendUntilMs(nextResend);
    setExpiresUntilMs(nextExpire);
    setNowMs(now);
    setDebugCode(meta.debug_code ?? null);
    savePending({
      mode,
      email: cleanEmail,
      resendUntilMs: nextResend,
      expiresUntilMs: nextExpire,
      debugCode: meta.debug_code ?? null,
    });
  };

  const handleRequestOtp = async () => {
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setResentNotice(null);
    setSubmitting(true);

    try {
      const res = await requestEmailOtp(cleaned, FIXED_SCOPE, honeypot);
      trackOtpRequested(mode);
      setEmail(cleaned);
      applyTimers(cleaned, res);
      setStep("verify");
    } catch (err) {
      setError(
        formatOtpError(
          err,
          "Could not send verification code right now. Please try again.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    const cleaned = email.trim().toLowerCase();
    setError(null);
    setResentNotice(null);
    setResending(true);

    try {
      const res = await resendEmailOtp(cleaned, FIXED_SCOPE, honeypot);
      applyTimers(cleaned, res);
      setResentNotice("New 6-digit code sent.");
    } catch (err) {
      setError(
        formatOtpError(
          err,
          "Could not resend code. Please try again shortly.",
        ),
      );
    } finally {
      setResending(false);
    }
  };

  const handleVerifyOtp = async (code: string) => {
    if (didNavigate.current) return;
    setError(null);
    setSubmitting(true);

    try {
      const referralSource =
        hasUrlRef || loadPendingReferral("visaprep") ? "web_link" : "manual_code";

      await verifyEmailOtp({
        email: email.trim().toLowerCase(),
        code,
        appScope: FIXED_SCOPE,
        accept_terms: true,
        age_confirmed_18_plus: true,
        referral_code: referralCode.trim() || undefined,
        referral_source: referralSource,
      });

      clearPendingReferral("visaprep");
      savePending(null);
      trackAuthCompleted(mode, Boolean(referralCode.trim()));
      didNavigate.current = true;
      router.replace(redirectTarget);
    } catch (err) {
      setError(
        formatOtpError(
          err,
          "Invalid or expired code. Please check the 6 digits or resend.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackToEntry = () => {
    setError(null);
    setResentNotice(null);
    setDebugCode(null);
    savePending(null);
    setStep("email");
  };

  const nextQuery = nextParam ? `?next=${encodeURIComponent(nextParam)}` : "";
  const loginHref = `/login${nextQuery}`;
  const registerHref = `/register${nextQuery}`;

  return (
    <AuthRedirectGuard redirectTo={redirectTarget}>
      <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#F8FAFC] px-4 py-6 sm:py-12">
        <div className="w-full max-w-[400px] rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:p-8">
          {/* Top Brand & Home Row */}
          <div className="mb-5 flex items-center justify-between">
            <VisaPrepLogo showSubtitle={false} size="sm" />
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[#64748B] transition hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>

          {/* Clean 2-Tab Switcher on Step 1 */}
          {step === "email" && (
            <div className="mb-5 grid grid-cols-2 rounded-xl bg-[#F1F5F9] p-1 text-xs font-semibold">
              <Link
                href={loginHref}
                aria-current={mode === "login" ? "page" : undefined}
                className={`rounded-lg py-2 text-center transition ${
                  mode === "login"
                    ? "bg-white text-[#0F172A] shadow-2xs"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                Sign In
              </Link>
              <Link
                href={registerHref}
                aria-current={mode === "register" ? "page" : undefined}
                className={`rounded-lg py-2 text-center transition ${
                  mode === "register"
                    ? "bg-white text-[#0F172A] shadow-2xs"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                Create Account
              </Link>
            </div>
          )}

          {step === "email" ? (
            <EmailEntryForm
              mode={mode}
              email={email}
              onEmailChange={setEmail}
              honeypot={honeypot}
              onHoneypotChange={setHoneypot}
              referralCode={referralCode}
              onReferralCodeChange={setReferralCode}
              submitting={submitting}
              error={error}
              onSubmit={handleRequestOtp}
            />
          ) : (
            <OtpVerificationForm
              destinationLabel={email.trim().toLowerCase()}
              resendSecondsLeft={resendSecondsLeft}
              expiresSecondsLeft={expiresSecondsLeft}
              verifying={submitting}
              resending={resending}
              error={error}
              infoMessage={resentNotice}
              debugCode={debugCode}
              onChangeDestination={handleBackToEntry}
              onResend={handleResendOtp}
              onVerify={handleVerifyOtp}
            />
          )}
        </div>
      </main>
    </AuthRedirectGuard>
  );
}
