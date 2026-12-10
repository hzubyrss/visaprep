import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_DOMAIN } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — VisaPrep AI Interview Simulator",
  description:
    "Answers to common questions about VisaPrep live AI voice realism, data privacy, custom job interviews, multilingual support, and credit billing.",
  alternates: { canonical: "/faqs" },
};

const FAQ_ITEMS = [
  {
    q: "How realistic are the voice interviews?",
    a: "VisaPrep uses bidirectional real-time audio powered by Google's Gemini Live API with natural turn-taking, speech interruption (barge-in), and adaptive follow-up questions that respond directly to what you say.",
  },
  {
    q: "Is VisaPrep affiliated with the U.S. government or any embassy?",
    a: `No. VisaPrep is an independent educational preparation simulator at ${SITE_DOMAIN}. It never claims to be a consular officer, does not provide legal immigration advice, and never predicts visa approval odds.`,
  },
  {
    q: "How are my transcripts and profile details protected?",
    a: "Questionnaires, candidate profiles, and interview transcripts are encrypted at rest, access-controlled per user, never made public, and never used to train external AI models without explicit separate opt-in.",
  },
  {
    q: "Can I practice for a specific job posting not listed in the catalog?",
    a: "Yes. Use the Custom Interview Builder in your dashboard to enter any job title, paste the job description, set seniority and skills, and launch a bespoke voice interview immediately.",
  },
  {
    q: "What happens if my internet disconnects during an interview?",
    a: "VisaPrep tracks live session heartbeats and Gemini Live session resumption handles so you can seamlessly reconnect without losing conversation context.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function FaqsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <SiteHeader />
      <main id="main-content" className="mx-auto max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Everything you need to know about practicing interviews safely with VisaPrep.
        </p>
        <div className="mt-10 space-y-4">
          {FAQ_ITEMS.map((item) => (
            <div key={item.q} className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-base font-bold text-slate-900">{item.q}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.a}</p>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
