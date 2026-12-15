"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Check, Copy } from "lucide-react";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";

function legacyCopyText(text: string): boolean {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function OtpCopyClient() {
  const [code, setCode] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [needsTap, setNeedsTap] = useState<boolean>(false);
  const [ready, setReady] = useState<boolean>(false);

  const performCopy = useCallback(async (targetCode: string, fromUserGesture = false) => {
    if (!targetCode) return;

    let success = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(targetCode);
        success = true;
      } catch {
        success = legacyCopyText(targetCode);
      }
    } else {
      success = legacyCopyText(targetCode);
    }

    if (success) {
      setCopied(true);
      setNeedsTap(false);
    } else if (!fromUserGesture) {
      setNeedsTap(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const rawFromQuery = (params.get("c") || params.get("code") || "").replace(/\D/g, "").slice(0, 6);
    const rawFromHash = window.location.hash.replace(/\D/g, "").slice(0, 6);
    const clean = rawFromQuery.length === 6 ? rawFromQuery : rawFromHash;

    if (clean.length === 6) {
      setCode(clean);
      try {
        window.history.replaceState(null, "", "/otp-copy");
      } catch {}

      // Notify any open /login tab in the same browser so it can fill the 6 digits automatically
      try {
        if ("BroadcastChannel" in window) {
          const channel = new BroadcastChannel("visaprep_otp_autofill");
          channel.postMessage({ type: "OTP_CLIPBOARD_READY", code: clean });
          channel.close();
        }
      } catch {}

      void performCopy(clean, false);
    }
    setReady(true);
  }, [performCopy]);

  const digits = code.length === 6 ? code.split("") : ["-", "-", "-", "-", "-", "-"];

  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-white sm:bg-[#F8FAFC]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#EFF6FF] via-[#EFF6FF]/45 to-transparent sm:h-80"
      />

      <header className="relative z-10 mx-auto flex h-16 w-full max-w-5xl items-center justify-between border-b border-slate-100/90 px-5 sm:border-b-0 sm:px-8 sm:pt-2">
        <VisaPrepLogo size="sm" subtitle="AI Visa Practice" />
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#334155] shadow-2xs transition hover:border-slate-300 hover:bg-white hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Sign In
        </Link>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-10">
        <div className="w-full max-w-[420px] rounded-3xl border border-[#E2E8F0] bg-white p-8 text-center shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
          {!ready ? (
            <p className="text-sm font-medium text-[#64748B]">Copying verification code...</p>
          ) : code.length !== 6 ? (
            <div className="space-y-4">
              <h1 className="text-xl font-extrabold text-[#0F172A]">No verification code found</h1>
              <p className="text-sm text-[#64748B]">
                Please request a fresh 6-digit verification code on the sign-in page.
              </p>
              <Link
                href="/login"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#2563EB] px-4 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
              >
                Go to Sign In
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                {copied ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700">
                    <Check className="h-3.5 w-3.5" />
                    Code Copied to Clipboard
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#2563EB]">
                    <Copy className="h-3.5 w-3.5" />
                    {needsTap ? "Tap button below to copy" : "Your Verification Code"}
                  </span>
                )}

                <h1 className="mt-3 text-[23px] font-extrabold tracking-tight text-[#0F172A]">
                  {copied ? "Ready to paste!" : "Your Verification Code"}
                </h1>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#64748B]">
                  {copied
                    ? "Switch back to your open VisaPrep tab or mobile app and paste your 6-digit code."
                    : "Tap Copy Code below to copy your one-time 6-digit verification code."}
                </p>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {digits.map((d, idx) => (
                  <div
                    key={idx}
                    className="flex h-13 items-center justify-center rounded-xl border border-[#CBD5E1] bg-[#F8FAFF] font-mono text-2xl font-extrabold text-[#0F172A]"
                  >
                    {d}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => void performCopy(code, true)}
                className={`flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-bold text-white shadow-md transition ${
                  copied
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF]"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied! Tap to Copy Again
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Code
                  </>
                )}
              </button>

              <p className="text-xs text-[#64748B]">
                Need to sign in here?{" "}
                <Link href="/login" className="font-semibold text-[#2563EB] hover:underline">
                  Open Sign In →
                </Link>
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
