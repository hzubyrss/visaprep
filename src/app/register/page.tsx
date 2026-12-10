import { Suspense } from "react";
import type { Metadata } from "next";
import { EmailOtpFlow } from "@/components/auth/EmailOtpFlow";

export const metadata: Metadata = {
  title: "Create Free Account — Email or Mobile OTP",
  description:
    "Create your free VisaPrep account using a 6-digit email or mobile verification code — no password required.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
          Loading registration...
        </div>
      }
    >
      <EmailOtpFlow mode="register" />
    </Suspense>
  );
}
