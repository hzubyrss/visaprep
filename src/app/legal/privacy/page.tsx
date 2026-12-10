import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how VisaPrep protects preparation questionnaires, voice audio consent, transcripts encryption, and account deletion rights.",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600">
          <p>
            <strong>Data Minimization & Encryption:</strong> VisaPrep requests only the high-level
            preparation details needed to simulate interviews. Never enter passport numbers,
            national IDs, or financial account numbers. All questionnaire answers, candidate
            profiles, and interview transcripts are encrypted at rest.
          </p>
          <p>
            <strong>Explicit Audio & Recording Consent:</strong> Live microphone access is requested
            explicitly before each session. Optional recording storage is strictly opt-in, private,
            never made public, and automatically governed by your configurable retention window.
          </p>
          <p>
            <strong>No Unauthorized Model Training:</strong> Your interview conversations and
            personal data are not used to train custom AI models without separate, explicit opt-in
            authorization.
          </p>
          <p>
            <strong>Your Rights:</strong> You may export your complete account data as JSON or
            permanently delete your account and interview records at any time from Account Settings.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
