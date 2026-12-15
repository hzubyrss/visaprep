import type { Metadata } from "next";
import { EmailOtpFlow } from "@/components/auth/EmailOtpFlow";
import { SITE_DOMAIN } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sign In or Create Account",
  description: `Quick 6-digit email code sign-in and account setup for VisaPrepAI (${SITE_DOMAIN}).`,
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <EmailOtpFlow />;
}
