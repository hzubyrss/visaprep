import { Suspense } from "react";
import type { Metadata } from "next";
import { EmailOtpFlow } from "@/components/auth/EmailOtpFlow";
import { SITE_DOMAIN } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sign In — Email or Mobile OTP",
  description: `Passwordless 6-digit Email or Mobile OTP sign-in for VisaPrep (${SITE_DOMAIN}).`,
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
          Loading sign-in...
        </div>
      }
    >
      <EmailOtpFlow mode="login" />
    </Suspense>
  );
}
