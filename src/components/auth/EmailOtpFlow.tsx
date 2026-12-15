"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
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
  const [partnerLeadToken, setPartnerLeadToken] = useState("");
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
    const plead = (params.get("plead") || "").trim();
    const croParam = (params.get("cro") || "").trim();
    const visaParam = (params.get("visa") || "").trim();
    if (nxt) setNextParam(nxt);
    if (croParam) {
      try {
        window.sessionStorage.setItem("vp_cro_experiment", croParam);
      } catch {}
    }
    if (visaParam) {
      try {
        window.sessionStorage.setItem("vp_cro_visa_type", visaParam);
      } catch {}
    }
    if (plead) {
      setPartnerLeadToken(plead);
      try {
        window.sessionStorage.setItem("vp_partner_lead_token", plead);
      } catch {}
    } else {
      try {
        const storedLead = window.sessionStorage.getItem("vp_partner_lead_token") || "";
        if (storedLead) setPartnerLeadToken(storedLead);
      } catch {}
    }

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
      setResentNotice("New 6-digit code sent to your inbox.");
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

      const authResult = await verifyEmailOtp({
        email: email.trim().toLowerCase(),
        code,
        appScope: FIXED_SCOPE,
        accept_terms: true,
        age_confirmed_18_plus: true,
        referral_code: referralCode.trim() || undefined,
        referral_source: referralSource,
        partner_lead_token: partnerLeadToken.trim() || undefined,
      });

      let activeCro = "";
      let activeVisa = "";
      try {
        const urlParams = new URLSearchParams(window.location.search);
        activeCro = (urlParams.get("cro") || window.sessionStorage.getItem("vp_cro_experiment") || "").trim();
        activeVisa = (urlParams.get("visa") || window.sessionStorage.getItem("vp_cro_visa_type") || "").trim();
        window.sessionStorage.removeItem("vp_partner_lead_token");
        window.sessionStorage.removeItem("vp_cro_experiment");
        window.sessionStorage.removeItem("vp_cro_visa_type");
      } catch {}

      clearPendingReferral("visaprep");
      savePending(null);
      const isNewSignup =
        Boolean(authResult?.is_new_user || authResult?.is_new_membership) ||
        mode === "register";
      trackAuthCompleted(isNewSignup, Boolean(referralCode.trim()), {
        experiment: activeCro || undefined,
        visaType: activeVisa || undefined,
      });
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
      <div className="relative flex min-h-[100dvh] flex-col bg-white sm:bg-[#F8FAFC]">
        {/* Subtle Brand Gradient Glow Top Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#EFF6FF] via-[#EFF6FF]/45 to-transparent sm:h-80"
        />

        {/* Pinned Top Navigation Bar (Eliminates Empty Top Void on Mobile & Anchors Desktop) */}
        <header className="relative z-10 mx-auto flex h-16 w-full max-w-5xl items-center justify-between border-b border-slate-100/90 px-5 sm:border-b-0 sm:px-8 sm:pt-2">
          <VisaPrepLogo size="sm" subtitle="AI Visa Practice" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#334155] shadow-2xs transition hover:border-slate-300 hover:bg-white hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>
        </header>

        {/* Main Content: Native Full-Width Layout on Mobile, Elevated Card on Desktop */}
        <main className="relative z-10 flex flex-1 flex-col justify-start px-5 pt-7 pb-8 sm:items-center sm:justify-center sm:px-4 sm:py-10">
          <div className="w-full sm:max-w-[430px] sm:rounded-3xl sm:border sm:border-[#E2E8F0] sm:bg-white sm:p-9 sm:shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            {step === "email" && (
              <div className="mb-6 grid grid-cols-2 rounded-xl bg-[#F1F5F9] p-1 text-[13px] font-semibold">
                <Link
                  href={loginHref}
                  aria-current={mode === "login" ? "page" : undefined}
                  className={`rounded-lg py-2.5 text-center transition ${
                    mode === "login"
                      ? "bg-white text-[#0F172A] shadow-xs"
                      : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href={registerHref}
                  aria-current={mode === "register" ? "page" : undefined}
                  className={`rounded-lg py-2.5 text-center transition ${
                    mode === "register"
                      ? "bg-white text-[#0F172A] shadow-xs"
                      : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
                >
                  Sign Up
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

        {/* Pinned Subtle Bottom Trust & Legal Footer (Anchors Tall Mobile Screens Cleanly) */}
        <footer className="relative z-10 mt-auto border-t border-slate-100 bg-[#F8FAFC]/80 px-5 py-4 sm:border-t-0 sm:bg-transparent sm:pb-6">
          <div className="mx-auto flex max-w-md flex-col items-center justify-between gap-2 text-[11.5px] text-[#64748B] sm:flex-row">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#475569]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
              Passwordless 6-digit email security
            </span>
            <div className="flex items-center gap-3">
              <Link href="/legal/terms" className="hover:text-[#0F172A] hover:underline">
                Terms
              </Link>
              <span>&bull;</span>
              <Link href="/legal/privacy" className="hover:text-[#0F172A] hover:underline">
                Privacy
              </Link>
              <span>&bull;</span>
              <Link href="/contact" className="hover:text-[#0F172A] hover:underline">
                Help
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </AuthRedirectGuard>
  );
}
