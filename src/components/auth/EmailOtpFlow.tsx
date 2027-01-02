"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Gift, ShieldCheck, User } from "lucide-react";
import { apiFetch, ApiError } from "@/lib/api";
import { trackAuthCompleted, trackOtpRequested } from "@/lib/analytics";
import { useAuth } from "@/lib/auth-context";
import {
  clearStoredGooglePkce,
  readStoredGooglePkce,
  startVisaPrepGoogleSignIn,
} from "@/lib/google-pkce";
import {
  readSavedCouponCode,
  resolvePlanSlugAlias,
  writeSavedCouponCode,
} from "@/lib/plans";
import { clearPendingReferral, loadPendingReferral, savePendingReferral } from "@/lib/referral";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { AuthRedirectGuard, resolveSafeNextPath } from "./AuthRedirectGuard";
import { EmailEntryForm } from "./EmailEntryForm";
import { OtpVerificationForm } from "./OtpVerificationForm";

const FIXED_SCOPE = "visa_interview" as const;
const STORAGE_KEY = "vp_pending_otp_v3";

interface PendingOtpSession {
  email: string;
  resendUntilMs: number;
  expiresUntilMs: number;
  debugCode?: string | null;
  nextParam?: string | null;
  visaParam?: string;
  planParam?: string;
  couponCode?: string;
  croParam?: string;
  referralCode?: string;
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

function loadPending(): PendingOtpSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingOtpSession;
    if (!parsed || !parsed.email || !parsed.expiresUntilMs || Date.now() > parsed.expiresUntilMs) {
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

function extractIntentFromNext(nextParam: string | null): {
  visaFromNext: string;
  planFromNext: string;
} {
  if (!nextParam) return { visaFromNext: "", planFromNext: "" };
  try {
    const fakeUrl = new URL(nextParam, "https://visaprepai.com");
    return {
      visaFromNext: (fakeUrl.searchParams.get("visa") || "").trim().toLowerCase(),
      planFromNext: (fakeUrl.searchParams.get("plan") || "").trim().toLowerCase(),
    };
  } catch {
    return { visaFromNext: "", planFromNext: "" };
  }
}

function buildPostLoginTarget(opts: {
  nextParam: string | null;
  visaParam: string;
  planParam: string;
  couponCode: string;
}): string {
  const normalizedPlan = resolvePlanSlugAlias(opts.planParam);
  const normalizedCoupon = opts.couponCode.trim().toUpperCase();
  const normalizedVisa = opts.visaParam.trim().toLowerCase();

  let baseTarget = "/dashboard";
  if (opts.nextParam) {
    baseTarget = resolveSafeNextPath(opts.nextParam, "/dashboard");
  } else if (normalizedPlan) {
    baseTarget = `/dashboard/billing?plan=${encodeURIComponent(normalizedPlan)}`;
  } else if (normalizedVisa) {
    const wizardSlug = normalizedVisa === "h1b" ? "employment" : normalizedVisa;
    baseTarget = `/dashboard/start?category=visa&visa=${encodeURIComponent(wizardSlug)}`;
  }

  try {
    const parsed = new URL(baseTarget, "https://visaprepai.com");
    if (parsed.pathname === "/dashboard/billing") {
      if (normalizedPlan && !parsed.searchParams.get("plan")) {
        parsed.searchParams.set("plan", normalizedPlan);
      }
      if (
        normalizedCoupon &&
        !parsed.searchParams.get("coupon") &&
        !parsed.searchParams.get("promo")
      ) {
        parsed.searchParams.set("coupon", normalizedCoupon);
      }
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return baseTarget;
  }
}

function computeDynamicAuthIntent(visaRaw: string, planRaw: string): {
  badge: string | null;
  heading: string | null;
} {
  if (planRaw) {
    return {
      badge: "Selected Practice Pack Ready",
      heading: "Sign in to complete your selected VisaPrepAI practice pack",
    };
  }
  const v = visaRaw.trim().toLowerCase();
  if (v === "f1" || v === "f-1") {
    return {
      badge: "Free 3-Min F-1 Voice Diagnostic",
      heading: "Sign in to start your Free 3-Minute US F-1 AI Voice Diagnostic",
    };
  }
  if (v === "b1-b2" || v === "b1b2" || v === "b1_b2") {
    return {
      badge: "Free 3-Min B1/B2 Voice Diagnostic",
      heading: "Sign in to start your Free 3-Minute US B1/B2 AI Voice Diagnostic",
    };
  }
  if (v === "h1b" || v === "h-1b" || v === "employment") {
    return {
      badge: "Free 3-Min H-1B Voice Diagnostic",
      heading: "Sign in to start your Free 3-Minute US H-1B AI Voice Diagnostic",
    };
  }
  if (v) {
    return {
      badge: "Free 3-Min AI Voice Diagnostic",
      heading: "Sign in to start your Free 3-Minute AI Visa Voice Diagnostic",
    };
  }
  return { badge: null, heading: null };
}

interface EmailOtpFlowProps {
  mode?: "login" | "register";
}

export function EmailOtpFlow({ mode = "login" }: EmailOtpFlowProps) {
  const router = useRouter();
  const { requestEmailOtp, resendEmailOtp, verifyEmailOtp, exchangeGoogleTicket, refreshUser } =
    useAuth();

  const [nextParam, setNextParam] = useState<string | null>(null);
  const [visaParam, setVisaParam] = useState<string>("");
  const [planParam, setPlanParam] = useState<string>("");
  const [couponCode, setCouponCode] = useState<string>("");
  const [croParam, setCroParam] = useState<string>("");
  const [hasUrlRef, setHasUrlRef] = useState(false);

  const [step, setStep] = useState<"email" | "verify" | "name">("email");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [showManualReferral, setShowManualReferral] = useState(false);
  const [partnerLeadToken, setPartnerLeadToken] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [resendUntilMs, setResendUntilMs] = useState(0);
  const [expiresUntilMs, setExpiresUntilMs] = useState(0);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [debugCode, setDebugCode] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resentNotice, setResentNotice] = useState<string | null>(null);
  const didNavigate = useRef(false);
  const handledGoogleTicket = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const pending = loadPending();

    const nxt = params.get("next") || pending?.nextParam || null;
    const refP = (params.get("ref") || pending?.referralCode || "").trim().toUpperCase();
    const plead = (params.get("plead") || "").trim();
    const incomingCro = (params.get("cro") || pending?.croParam || "").trim();
    const incomingVisa = (params.get("visa") || pending?.visaParam || "").trim();
    const incomingPlan = (params.get("plan") || pending?.planParam || "").trim();
    const incomingCoupon = (
      params.get("coupon") ||
      params.get("promo") ||
      pending?.couponCode ||
      ""
    )
      .trim()
      .toUpperCase();

    if (nxt) setNextParam(nxt);
    if (incomingVisa) setVisaParam(incomingVisa);
    if (incomingPlan) setPlanParam(incomingPlan);
    if (incomingCro) {
      setCroParam(incomingCro);
      try {
        window.sessionStorage.setItem("vp_cro_experiment", incomingCro);
      } catch {}
    }
    if (incomingVisa) {
      try {
        window.sessionStorage.setItem("vp_cro_visa_type", incomingVisa);
      } catch {}
    }
    if (incomingCoupon) {
      setCouponCode(incomingCoupon);
      writeSavedCouponCode(incomingCoupon);
    } else {
      const savedCoupon = readSavedCouponCode();
      if (savedCoupon) setCouponCode(savedCoupon);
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
      savePendingReferral(refP, "visaprep", "web_link");
    } else {
      const stored = loadPendingReferral("visaprep");
      if (stored?.code) {
        setReferralCode(stored.code);
        setHasUrlRef(true);
      }
    }

    if (pending?.email) {
      setEmail(pending.email);
      setResendUntilMs(pending.resendUntilMs);
      setExpiresUntilMs(pending.expiresUntilMs);
      setDebugCode(pending.debugCode ?? null);
      setStep("verify");
    }

    const googleError = params.get("google_error");
    const googleTicket = params.get("google_ticket");

    if (googleError || googleTicket) {
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete("google_error");
      cleanUrl.searchParams.delete("google_error_description");
      cleanUrl.searchParams.delete("google_ticket");
      window.history.replaceState({}, "", cleanUrl.pathname + cleanUrl.search);
    }

    if (googleError) {
      clearStoredGooglePkce();
      const customDesc = params.get("google_error_description");
      if (googleError === "cancelled") {
        setError("Google sign-in was cancelled. You can try again or continue with your email code.");
      } else if (customDesc) {
        setError(customDesc);
      } else {
        setError("Could not complete Google sign-in right now. Please try again or use your email code.");
      }
      return;
    }

    if (googleTicket && !handledGoogleTicket.current) {
      handledGoogleTicket.current = true;
      const pkceState = readStoredGooglePkce();
      clearStoredGooglePkce();

      if (!pkceState?.verifier) {
        setError("Your Google sign-in session expired. Please click Continue with Google again.");
        return;
      }

      setGoogleSubmitting(true);
      setError(null);

      void (async () => {
        try {
          const effectiveRef =
            refP ||
            pkceState.referralCode ||
            loadPendingReferral("visaprep")?.code ||
            undefined;
          const effectiveLead = plead || pkceState.partnerLeadToken || undefined;
          const effectiveCoupon =
            incomingCoupon || pkceState.couponCode || readSavedCouponCode() || "";
          if (effectiveCoupon) {
            writeSavedCouponCode(effectiveCoupon);
          }

          const authResult = await exchangeGoogleTicket({
            ticket: googleTicket,
            codeVerifier: pkceState.verifier,
            appScope: FIXED_SCOPE,
            referral_code: effectiveRef,
            referral_source: effectiveRef ? "web_link" : undefined,
            partner_lead_token: effectiveLead,
          });

          let activeCro = pkceState.croExperiment || incomingCro || "";
          let activeVisa = pkceState.visaParam || incomingVisa || "";
          try {
            activeCro =
              activeCro || (window.sessionStorage.getItem("vp_cro_experiment") || "").trim();
            activeVisa =
              activeVisa || (window.sessionStorage.getItem("vp_cro_visa_type") || "").trim();
            window.sessionStorage.removeItem("vp_partner_lead_token");
            window.sessionStorage.removeItem("vp_cro_experiment");
            window.sessionStorage.removeItem("vp_cro_visa_type");
          } catch {}

          clearPendingReferral("visaprep");
          savePending(null);

          const isNewSignup = Boolean(authResult?.is_new_user || authResult?.is_new_membership);
          trackAuthCompleted(isNewSignup, Boolean(effectiveRef), {
            experiment: activeCro || undefined,
            visaType: activeVisa || undefined,
            method: "google",
          });

          const targetAfterGoogle = buildPostLoginTarget({
            nextParam: nxt || pkceState.nextParam || null,
            visaParam: activeVisa,
            planParam: incomingPlan || pkceState.planParam || "",
            couponCode: effectiveCoupon,
          });
          didNavigate.current = true;
          router.replace(targetAfterGoogle);
        } catch (err) {
          setError(
            formatOtpError(
              err,
              "Could not verify your Google sign-in session. Please try again.",
            ),
          );
          setGoogleSubmitting(false);
        }
      })();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (step !== "verify") return;
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [step]);

  const resendSecondsLeft = Math.max(0, Math.ceil((resendUntilMs - nowMs) / 1000));
  const expiresSecondsLeft = Math.max(0, Math.ceil((expiresUntilMs - nowMs) / 1000));

  const { visaFromNext, planFromNext } = useMemo(
    () => extractIntentFromNext(nextParam),
    [nextParam],
  );
  const effectiveVisaIntent = visaParam || visaFromNext;
  const effectivePlanIntent = planParam || planFromNext;
  const { badge: intentBadge, heading: intentHeading } = useMemo(
    () => computeDynamicAuthIntent(effectiveVisaIntent, effectivePlanIntent),
    [effectiveVisaIntent, effectivePlanIntent],
  );

  const redirectTarget = useMemo(
    () =>
      buildPostLoginTarget({
        nextParam,
        visaParam: effectiveVisaIntent,
        planParam: effectivePlanIntent,
        couponCode,
      }),
    [couponCode, effectivePlanIntent, effectiveVisaIntent, nextParam],
  );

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
      email: cleanEmail,
      resendUntilMs: nextResend,
      expiresUntilMs: nextExpire,
      debugCode: meta.debug_code ?? null,
      nextParam,
      visaParam: effectiveVisaIntent || undefined,
      planParam: effectivePlanIntent || undefined,
      couponCode: couponCode || undefined,
      croParam: croParam || undefined,
      referralCode: referralCode.trim() || undefined,
    });
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setResentNotice(null);
    setGoogleSubmitting(true);
    try {
      await startVisaPrepGoogleSignIn({
        nextParam,
        visaParam: effectiveVisaIntent || undefined,
        planParam: effectivePlanIntent || undefined,
        couponCode: couponCode || undefined,
        croExperiment: croParam || undefined,
        referralCode: referralCode.trim() || undefined,
        partnerLeadToken: partnerLeadToken.trim() || undefined,
      });
    } catch {
      setGoogleSubmitting(false);
      setError("Could not launch Google sign-in in this browser. Please continue with your email code.");
    }
  };

  const handleRequestOtp = async () => {
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (couponCode) {
      writeSavedCouponCode(couponCode);
    }
    if (referralCode.trim()) {
      savePendingReferral(referralCode.trim().toUpperCase(), "visaprep", hasUrlRef ? "web_link" : "manual_code");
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
      if (couponCode) {
        writeSavedCouponCode(couponCode);
      }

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

      let activeCro = croParam;
      let activeVisa = effectiveVisaIntent;
      try {
        const urlParams = new URLSearchParams(window.location.search);
        activeCro = (
          urlParams.get("cro") ||
          activeCro ||
          window.sessionStorage.getItem("vp_cro_experiment") ||
          ""
        ).trim();
        activeVisa = (
          urlParams.get("visa") ||
          activeVisa ||
          window.sessionStorage.getItem("vp_cro_visa_type") ||
          ""
        ).trim();
        window.sessionStorage.removeItem("vp_partner_lead_token");
        window.sessionStorage.removeItem("vp_cro_experiment");
        window.sessionStorage.removeItem("vp_cro_visa_type");
      } catch {}

      clearPendingReferral("visaprep");
      savePending(null);

      const isNewSignup = Boolean(authResult?.is_new_user || authResult?.is_new_membership);
      trackAuthCompleted(isNewSignup, Boolean(referralCode.trim()), {
        experiment: activeCro || undefined,
        visaType: activeVisa || undefined,
        method: "email_otp",
      });

      if (isNewSignup) {
        setResentNotice(null);
        setError(null);
        setFullName("");
        setStep("name");
        return;
      }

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

  const handleCompleteNameStep = async (e: FormEvent) => {
    e.preventDefault();
    if (didNavigate.current) return;
    setError(null);

    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      setError("Please enter your name to finish signing in.");
      return;
    }

    setSubmitting(true);
    try {
      const tz =
        typeof Intl !== "undefined"
          ? Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
          : "UTC";
      const manualRef = !hasUrlRef ? referralCode.trim().toUpperCase() : "";

      await apiFetch("/profile", {
        method: "PUT",
        body: JSON.stringify({
          name: trimmedName,
          ...(manualRef ? { referral_code: manualRef, app_scope: FIXED_SCOPE } : {}),
          timezone: tz,
        }),
      });

      await refreshUser();
      didNavigate.current = true;
      router.replace(redirectTarget);
    } catch (err) {
      setError(
        formatOtpError(
          err,
          "Could not save your name right now. Please try again.",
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

  return (
    <AuthRedirectGuard
      redirectTo={redirectTarget}
      suspendRedirect={step === "name" || submitting || googleSubmitting}
    >
      <div className="relative flex min-h-[100dvh] flex-col bg-white sm:bg-[#F8FAFC]">
        {/* Subtle Brand Gradient Glow Top Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#EFF6FF] via-[#EFF6FF]/45 to-transparent sm:h-80"
        />

        {/* Pinned Top Navigation Bar */}
        <header className="relative z-10 mx-auto flex h-16 w-full max-w-5xl items-center justify-between border-b border-slate-100/90 px-5 sm:border-b-0 sm:px-8 sm:pt-2">
          <VisaPrepLogo size="sm" subtitle="AI Visa Practice" />
          {step !== "name" && (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#334155] shadow-2xs transition hover:border-slate-300 hover:bg-white hover:text-[#0F172A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          )}
        </header>

        {/* Main Content: Native Full-Width Layout on Mobile, Elevated Card on Desktop */}
        <main className="relative z-10 flex flex-1 flex-col justify-start px-5 pt-7 pb-8 sm:items-center sm:justify-center sm:px-4 sm:py-10">
          <div className="w-full sm:max-w-[430px] sm:rounded-3xl sm:border sm:border-[#E2E8F0] sm:bg-white sm:p-9 sm:shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            {step === "email" && (
              <EmailEntryForm
                email={email}
                onEmailChange={setEmail}
                honeypot={honeypot}
                onHoneypotChange={setHoneypot}
                referralCode={referralCode}
                onReferralCodeChange={setReferralCode}
                couponCode={couponCode}
                intentBadge={intentBadge}
                intentHeading={intentHeading}
                submitting={submitting}
                googleSubmitting={googleSubmitting}
                error={error}
                onSubmit={handleRequestOtp}
                onGoogleSignIn={handleGoogleSignIn}
              />
            )}

            {step === "verify" && (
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

            {step === "name" && (
              <form onSubmit={handleCompleteNameStep} className="space-y-5" noValidate>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Email verified &bull; 1 Free 3-Min Diagnostic Unlocked
                  </span>
                  <h1 className="mt-3 text-[24px] font-extrabold tracking-tight text-[#0F172A] sm:text-[25px]">
                    Enter your name
                  </h1>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">
                    Finish setting up your VisaPrep account to start practicing.
                  </p>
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
                  <label htmlFor="vp-onboard-name" className="block text-[13px] font-semibold text-[#1E293B]">
                    Your Name
                  </label>
                  <div className="relative mt-2">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3B8]" />
                    <input
                      id="vp-onboard-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      autoFocus
                      required
                      maxLength={120}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      disabled={submitting}
                      className="h-12 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 pl-11 pr-4 text-base font-medium text-[#0F172A] shadow-2xs transition placeholder:font-normal placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15 disabled:opacity-60 sm:text-sm"
                    />
                  </div>
                </div>

                {!hasUrlRef && (
                  <div>
                    {showManualReferral ? (
                      <div>
                        <div className="flex items-center justify-between">
                          <label htmlFor="vp-onboard-referral" className="text-xs font-semibold text-[#475569]">
                            Referral code <span className="font-normal text-slate-400">(optional)</span>
                          </label>
                          <button
                            type="button"
                            onClick={() => setShowManualReferral(false)}
                            className="text-xs font-medium text-slate-400 hover:text-slate-600"
                          >
                            Hide
                          </button>
                        </div>
                        <div className="relative mt-1.5">
                          <Gift className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                          <input
                            id="vp-onboard-referral"
                            name="referral_code"
                            type="text"
                            maxLength={32}
                            value={referralCode}
                            onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                            placeholder="VISAXXXXXX"
                            disabled={submitting}
                            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] pl-10 pr-3.5 font-mono text-base uppercase tracking-wider text-[#0F172A] placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#2563EB]/15 sm:text-xs"
                          />
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowManualReferral(true)}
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
                      Signing in...
                    </>
                  ) : (
                    <>
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </main>

        {/* Pinned Subtle Bottom Trust & Legal Footer */}
        <footer className="relative z-10 mt-auto border-t border-slate-100 bg-[#F8FAFC]/80 px-5 py-4 sm:border-t-0 sm:bg-transparent sm:pb-6">
          <div className="mx-auto flex max-w-md flex-col items-center justify-between gap-2 text-[11.5px] text-[#64748B] sm:flex-row">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#475569]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
              Google &amp; passwordless 6-digit email security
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
