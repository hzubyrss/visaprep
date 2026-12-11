import type { Metadata } from "next";
import { EmailOtpFlow } from "@/components/auth/EmailOtpFlow";

export const metadata: Metadata = {
  title: "Create Free Account",
  description:
    "Create your free VisaPrepAI account in seconds using a 6-digit email code — no password required.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return <EmailOtpFlow mode="register" />;
}
