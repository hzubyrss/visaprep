"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/api";
import { trackAuthCompleted, trackOtpRequested } from "@/lib/analytics";
import { useAuth } from "@/lib/auth-context";
import { clearPendingReferral, loadPendingReferral } from "@/lib/referral";
import { SITE_DOMAIN } from "@/lib/site";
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
        : "Our verification email service is temporarily busy. Please try again in a moment.";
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
  const searchParams = useSearchParams();
  const { requestEmailOtp, resendEmailOtp, verifyEmailOtp } = useAuth();

  const refParam = searchParams.get("ref") || "";
  const nextParam = searchParams.get("next");

  const [initialPending] = useState<PendingOtpSession | null>(() => loadPending(mode));

  const [step, setStep] = useState<"email" | "verify">(() =>
    initialPending?.email ? "verify" : "email",
  );
  const [email, setEmail] = useState(() => initialPending?.email ?? "");
  const [referralCode, setReferralCode] = useState(() => {
    if (refParam.trim()) return refParam.trim().toUpperCase();
    const stored = loadPendingReferral("visaprep");
    return stored?.code ?? "";
  });
  const [honeypot, setHoneypot] = useState("");

  const [resendUntilMs, setResendUntilMs] = useState(() => initialPending?.resendUntilMs ?? 0);
  const [expiresUntilMs, setExpiresUntilMs] = useState(() => initialPending?.expiresUntilMs ?? 0);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [debugCode, setDebugCode] = useState<string | null>(() => initialPending?.debugCode ?? null);

  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const didNavigate = useRef(false);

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
    setInfoMessage(null);
    setSubmitting(true);

    try {
      const res = await requestEmailOtp(cleaned, FIXED_SCOPE, honeypot);
      trackOtpRequested(mode);
      setEmail(cleaned);
      applyTimers(cleaned, res);
      setStep("verify");
      setInfoMessage(`Verification code sent to ${cleaned}. Check your inbox.`);
    } catch (err) {
      setError(
        formatOtpError(
          err,
          "Could not send verification code right now. Please try again in a moment.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    const cleaned = email.trim().toLowerCase();
    setError(null);
    setInfoMessage(null);
    setResending(true);

    try {
      const res = await resendEmailOtp(cleaned, FIXED_SCOPE, honeypot);
      applyTimers(cleaned, res);
      setInfoMessage(`A fresh 6-digit code was sent to ${cleaned}.`);
    } catch (err) {
      setError(
        formatOtpError(
          err,
          "Could not resend the verification code. Please try again shortly.",
        ),
      );
    } finally {
      setResending(false);
    }
  };

  const handleVerifyOtp = async (code: string, name?: string) => {
    if (didNavigate.current) return;
    setError(null);
    setSubmitting(true);

    try {
      const referralSource =
        refParam || loadPendingReferral("visaprep") ? "web_link" : "manual_code";

      await verifyEmailOtp({
        email: email.trim().toLowerCase(),
        code,
        appScope: FIXED_SCOPE,
        name: mode === "register" ? name : undefined,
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
          "Invalid or expired verification code. Please check the 6 digits or request a new code.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackToEntry = () => {
    setError(null);
    setInfoMessage(null);
    setDebugCode(null);
    savePending(null);
    setStep("email");
  };

  const nextQuery = nextParam ? `?next=${encodeURIComponent(nextParam)}` : "";
  const alternateHref = mode === "login" ? `/register${nextQuery}` : `/login${nextQuery}`;
  const alternateLabel = mode === "login" ? "Create Free Account" : "Sign In";
  const alternatePrefix =
    mode === "login" ? "New to VisaPrep?" : "Already have a VisaPrep account?";

  return (
    <AuthRedirectGuard redirectTo={redirectTarget}>
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-9">
          <div className="mb-6 flex items-center justify-between">
            <Link href="/" className="inline-flex items-center">
              <VisaPrepLogo subtitle={SITE_DOMAIN} />
            </Link>
            <Link
              href="/"
              className="text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
            >
              Back home
            </Link>
          </div>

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
              alternateHref={alternateHref}
              alternateLabel={alternateLabel}
              alternatePrefix={alternatePrefix}
            />
          ) : (
            <OtpVerificationForm
              mode={mode}
              destinationLabel={email.trim().toLowerCase()}
              resendSecondsLeft={resendSecondsLeft}
              expiresSecondsLeft={expiresSecondsLeft}
              verifying={submitting}
              resending={resending}
              error={error}
              infoMessage={infoMessage}
              debugCode={debugCode}
              onChangeDestination={handleBackToEntry}
              onResend={handleResendOtp}
              onVerify={handleVerifyOtp}
            />
          )}
        </div>
      </div>
    </AuthRedirectGuard>
  );
}
