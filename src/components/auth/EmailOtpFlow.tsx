"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { clearPendingReferral, loadPendingReferral } from "@/lib/referral";
import { AuthRedirectGuard, resolveSafeNextPath } from "./AuthRedirectGuard";
import { EmailEntryForm, type OtpChannel } from "./EmailEntryForm";
import { OtpVerificationForm } from "./OtpVerificationForm";

const STORAGE_KEY = "vp_visaprep_otp_v1";
const FIXED_SCOPE = "visa_interview" as const;

interface PendingOtpSession {
  channel: OtpChannel;
  email: string;
  countryCode: string;
  phoneNumber: string;
  resendUntilMs: number;
  expiresUntilMs: number;
  debugCode?: string | null;
}

function savePending(state: PendingOtpSession | null): void {
  if (typeof window === "undefined") return;
  try {
    if (!state) {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage quota issues
  }
}

function loadPending(): PendingOtpSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingOtpSession;
    if (typeof parsed?.expiresUntilMs !== "number") return null;
    if (Date.now() > parsed.expiresUntilMs + 60_000) {
      window.sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

interface EmailOtpFlowProps {
  mode: "login" | "register";
}

export function EmailOtpFlow({ mode }: EmailOtpFlowProps) {
  const {
    requestEmailOtp,
    resendEmailOtp,
    verifyEmailOtp,
    requestPhoneOtp,
    verifyPhoneOtp,
  } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const nextParam = searchParams.get("next");
  const refParam = searchParams.get("ref") || "";
  const prefillEmail = searchParams.get("email") || "";

  const [step, setStep] = useState<"entry" | "otp">("entry");
  const [channel, setChannel] = useState<OtpChannel>("email");
  const [referralCode, setReferralCode] = useState(refParam.trim().toUpperCase());
  const [email, setEmail] = useState(prefillEmail);
  const [countryCode, setCountryCode] = useState("+92");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [name, setName] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [resendUntilMs, setResendUntilMs] = useState(0);
  const [expiresUntilMs, setExpiresUntilMs] = useState(0);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [debugCode, setDebugCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      if (refParam.trim()) {
        setReferralCode(refParam.trim().toUpperCase());
        return;
      }
      const stored = loadPendingReferral("visaprep");
      if (stored?.code) {
        setReferralCode(stored.code);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [refParam]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const pending = loadPending();
      if (pending) {
        setChannel(pending.channel || "email");
        setEmail(pending.email || "");
        setCountryCode(pending.countryCode || "+92");
        setPhoneNumber(pending.phoneNumber || "");
        setResendUntilMs(pending.resendUntilMs);
        setExpiresUntilMs(pending.expiresUntilMs);
        setDebugCode(pending.debugCode ?? null);
        setStep("otp");
        setNowMs(Date.now());
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (step !== "otp") return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        setNowMs(Date.now());
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [step]);

  const resendSecondsLeft = useMemo(
    () => Math.max(0, Math.ceil((resendUntilMs - nowMs) / 1000)),
    [resendUntilMs, nowMs]
  );
  const expiresSecondsLeft = useMemo(
    () => Math.max(0, Math.ceil((expiresUntilMs - nowMs) / 1000)),
    [expiresUntilMs, nowMs]
  );

  const redirectTarget = resolveSafeNextPath(nextParam, "/dashboard");

  const applyOtpResponse = (
    nextChannel: OtpChannel,
    normalizedEmail: string,
    dial: string,
    phone: string,
    meta: { resend_after_seconds?: number; expires_in_seconds?: number; debug_code?: string | null }
  ) => {
    const now = Date.now();
    const nextResend = now + (meta.resend_after_seconds ?? 60) * 1000;
    const nextExpire = now + (meta.expires_in_seconds ?? 600) * 1000;
    setResendUntilMs(nextResend);
    setExpiresUntilMs(nextExpire);
    setNowMs(now);
    setDebugCode(meta.debug_code ?? null);
    setDigits(["", "", "", "", "", ""]);
    setStep("otp");
    savePending({
      channel: nextChannel,
      email: normalizedEmail,
      countryCode: dial,
      phoneNumber: phone,
      resendUntilMs: nextResend,
      expiresUntilMs: nextExpire,
      debugCode: meta.debug_code ?? null,
    });
  };

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) {
      setError("Please accept the Terms of Service and Privacy Policy to continue.");
      return;
    }

    setBusy(true);
    setError(null);
    setInfoMessage(null);

    try {
      if (channel === "email") {
        const cleaned = email.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
          setError("Please enter a valid email address.");
          setBusy(false);
          return;
        }
        const res = await requestEmailOtp(cleaned, FIXED_SCOPE, honeypot);
        applyOtpResponse("email", cleaned, countryCode, phoneNumber, res);
        setInfoMessage(res.message);
      } else {
        const cleanedPhone = phoneNumber.replace(/[^\d]/g, "");
        if (cleanedPhone.length < 7 || cleanedPhone.length > 15) {
          setError("Please enter a valid mobile number.");
          setBusy(false);
          return;
        }
        const res = await requestPhoneOtp(countryCode, cleanedPhone, FIXED_SCOPE);
        applyOtpResponse("phone", email, countryCode, cleanedPhone, res);
        setInfoMessage(res.message);
      }
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.errorCode === "OTP_COOLDOWN" && typeof err.data?.retry_after_seconds === "number") {
          const retry = err.data.retry_after_seconds;
          const now = Date.now();
          setResendUntilMs(now + retry * 1000);
          setExpiresUntilMs(now + 600 * 1000);
          setNowMs(now);
          setStep("otp");
        }
        setError(err.message);
      } else {
        setError("Could not send verification code. Please check your connection and try again.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setError(null);
    setInfoMessage(null);
    try {
      if (channel === "email") {
        const cleaned = email.trim().toLowerCase();
        const res = await resendEmailOtp(cleaned, FIXED_SCOPE, honeypot);
        applyOtpResponse("email", cleaned, countryCode, phoneNumber, res);
        setInfoMessage("A fresh 6-digit verification code has been sent.");
      } else {
        const cleanedPhone = phoneNumber.replace(/[^\d]/g, "");
        const res = await requestPhoneOtp(countryCode, cleanedPhone, FIXED_SCOPE);
        applyOtpResponse("phone", email, countryCode, cleanedPhone, res);
        setInfoMessage("A fresh 6-digit SMS code has been sent.");
      }
    } catch (err) {
      if (err instanceof ApiError && typeof err.data?.retry_after_seconds === "number") {
        setResendUntilMs(Date.now() + err.data.retry_after_seconds * 1000);
        setNowMs(Date.now());
      }
      setError(err instanceof Error ? err.message : "Could not resend code. Please try again.");
    } finally {
      setResending(false);
    }
  };

  const handleVerify = async (codeOverride?: string) => {
    const code = (codeOverride ?? digits.join("")).replace(/\D+/g, "").slice(0, 6);
    if (code.length !== 6) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }

    setBusy(true);
    setError(null);
    setInfoMessage(null);
    const referralSource = refParam || loadPendingReferral("visaprep") ? "web_link" : "manual_code";

    try {
      if (channel === "email") {
        await verifyEmailOtp({
          email: email.trim().toLowerCase(),
          code,
          appScope: FIXED_SCOPE,
          name: name.trim() || undefined,
          accept_terms: acceptTerms,
          age_confirmed_18_plus: true,
          referral_code: referralCode.trim() || undefined,
          referral_source: referralSource,
        });
      } else {
        await verifyPhoneOtp({
          countryCode,
          phoneNumber: phoneNumber.replace(/[^\d]/g, ""),
          code,
          appScope: FIXED_SCOPE,
          name: name.trim() || undefined,
          accept_terms: acceptTerms,
          age_confirmed_18_plus: true,
          referral_code: referralCode.trim() || undefined,
          referral_source: referralSource,
        });
      }
      clearPendingReferral("visaprep");
      savePending(null);
      router.replace(redirectTarget);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleChangeTarget = () => {
    savePending(null);
    setStep("entry");
    setDigits(["", "", "", "", "", ""]);
    setDebugCode(null);
    setError(null);
    setInfoMessage(null);
  };

  const targetDisplay =
    channel === "email" ? email : `${countryCode} ${phoneNumber.replace(/[^\d]/g, "")}`;

  return (
    <AuthRedirectGuard redirectTo={redirectTarget}>
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-sm">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E3A8A] text-white shadow-xs">
              <ShieldCheck className="h-4.5 w-4.5" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-[#0F172A]">
                VisaPrep
              </span>
              <span className="block text-[10px] font-semibold text-[#0F766E]">visaprepai.com</span>
            </div>
          </Link>

          {step === "entry" ? (
            <EmailEntryForm
              channel={channel}
              onChannelChange={(c) => {
                setChannel(c);
                setError(null);
              }}
              email={email}
              onEmailChange={setEmail}
              countryCode={countryCode}
              onCountryCodeChange={setCountryCode}
              phoneNumber={phoneNumber}
              onPhoneNumberChange={setPhoneNumber}
              acceptTerms={acceptTerms}
              onAcceptTermsChange={setAcceptTerms}
              honeypot={honeypot}
              onHoneypotChange={setHoneypot}
              onSubmit={handleRequestCode}
              busy={busy}
              error={error}
              mode={mode}
              referralCode={referralCode}
              onReferralCodeChange={setReferralCode}
            />
          ) : (
            <OtpVerificationForm
              channel={channel}
              email={targetDisplay}
              digits={digits}
              onDigitsChange={setDigits}
              name={name}
              onNameChange={setName}
              showNameField={mode === "register"}
              resendSecondsLeft={resendSecondsLeft}
              expiresSecondsLeft={expiresSecondsLeft}
              busy={busy}
              resending={resending}
              error={error}
              infoMessage={infoMessage}
              debugCode={debugCode}
              onVerify={handleVerify}
              onResend={handleResend}
              onChangeEmail={handleChangeTarget}
            />
          )}

          <div className="mt-6 border-t border-slate-100 pt-5 text-center text-xs text-slate-500">
            {mode === "register" ? (
              <span>
                Already have a VisaPrep account?{" "}
                <Link href="/login" className="font-semibold text-[#1E3A8A] hover:underline">
                  Sign in with Code
                </Link>
              </span>
            ) : (
              <span>
                New to VisaPrep?{" "}
                <Link href="/register" className="font-semibold text-[#1E3A8A] hover:underline">
                  Create Free Account
                </Link>
              </span>
            )}
          </div>
        </div>
      </div>
    </AuthRedirectGuard>
  );
}
