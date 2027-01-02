import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "VisaPrepAI FAQs: Credits, Privacy & Practice",
  description:
    "Clear answers about VisaPrepAI voice mock interviews, US/UK/Canada/Australia tracks, Email OTP privacy, credit billing, and cancellation.",
  path: "/faqs",
});

const FAQ_GROUPS = [
  {
    category: "Platform & Live Voice AI",
    items: [
      {
        q: "How realistic are the voice interviews?",
        a: "VisaPrep uses low-latency bidirectional live audio with natural turn-taking, conversational interruptions, and adaptive follow-up questions tailored directly to what you say.",
      },
      {
        q: "What happens if my internet disconnects during an interview?",
        a: "VisaPrep tracks active session heartbeats and supports session resumption so brief network drops recover smoothly without losing context.",
      },
      {
        q: "Can I practice in Urdu, Hindi, Arabic, or other languages first?",
        a: "Yes. VisaPrepAI supports all 11 live practice languages—English, Urdu, Hindi, Arabic, Punjabi, Bengali, Spanish, French, German, Portuguese, and Mandarin Chinese—for conceptual clarity and preparation, while noting transparently when official embassy interviews are conducted in English.",
      },
    ],
  },
  {
    category: "Visa, Career & Evaluation Accuracy",
    items: [
      {
        q: "Is VisaPrep affiliated with the U.S. Embassy, UKVI, IRCC, or any government?",
        a: `No. VisaPrep is an independent educational preparation simulator at ${SITE_DOMAIN}. It never claims to be a consular officer, never provides legal immigration advice, and never predicts visa approval odds.`,
      },
      {
        q: "Can I practice for a specific job posting not listed in the catalog?",
        a: "Yes. Open the Custom Interview Builder in your dashboard to enter any job title, paste the job description, set seniority and skills, and launch a bespoke interview.",
      },
      {
        q: "Do I have to type long essays to configure a session?",
        a: "No. Preparation profiles use country chips, structured selectors, and month/year pickers so you start speaking in under a minute.",
      },
    ],
  },
  {
    category: "Privacy, Security & Billing",
    items: [
      {
        q: "How are my transcripts and profile details protected?",
        a: "Questionnaires, profiles, and interview transcripts are encrypted at rest, access-controlled per account, never made public, and never used to train third-party AI models without separate explicit opt-in.",
      },
      {
        q: "Do I ever enter passport numbers or bank account numbers?",
        a: "Never. VisaPrep enforces strict data minimization and explicitly asks users not to enter passport numbers, national IDs, or bank credentials.",
      },
      {
        q: "Is creating an account free, or are there free interview minutes?",
        a: "Yes! Creating a Free Account ($0) via Google or 6-digit Email OTP includes 1 Free 3-Minute Diagnostic Voice Round, a saved reusable visa profile, destination guides, and interactive /demo walkthroughs. Full live two-way AI voice interviews are available via One-Time Packs (1-Interview Trial Pack $5 for +2 credits up to 10 min/session, 10-Credit Pack $15 for +10 credits up to 15 min/session, or 30-Credit Pack $39 for +30 credits up to 15 min/session) or Monthly Plans (Starter $19/month for 16 credits up to 15 min/session, Pro $49/month for 50 credits up to 30 min/session, or Business & Institutions $199/month for +250 credits up to 30 min/session).",
      },
      {
        q: "How does mobile practice work?",
        a: `VisaPrepAI runs directly in Chrome, Safari, or Edge as a Mobile Browser Web App (Android & iOS — No Download Needed) at ${SITE_DOMAIN}, with full credit, profile, and readiness report sync across devices.`,
      },
      {
        q: "What happens if a session fails to connect due to a technical error?",
        a: "Interview credits are tracked in an auditable ledger and automatically restored to your balance if a session fails to connect before live conversation begins.",
      },
    ],
  },
];

const ALL_FAQS = FAQ_GROUPS.flatMap((g) => g.items);

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "FAQs", item: `${SITE_URL}/faqs` },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function FaqsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <PageHeroBanner
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
          badge="Help & Documentation"
          title="Frequently Asked Questions"
          description="Clear answers on how VisaPrep voice simulations work, what rubrics measure, how your privacy is safeguarded, and how web + mobile credits stay in sync."
          primaryCta={{ label: "Create Free Account", href: "/register" }}
          secondaryCta={{ label: "Contact Support", href: "/contact" }}
          imageSrc="/hero/practice-f1-student.jpg"
          imageAlt="Applicant reviewing VisaPrep guides and practicing interview answers"
          imageBadge="Transparent Platform Policies"
          highlights={["No Legal Advice", "Encrypted Profiles", "Auto Failure Refunds"]}
        />

        <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
          {FAQ_GROUPS.map((group) => (
            <section key={group.category}>
              <h2 className="text-xl font-extrabold text-[#0F172A]">{group.category}</h2>
              <div className="mt-4 space-y-4">
                {group.items.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs"
                  >
                    <h3 className="text-base font-bold text-[#0F172A]">{item.q}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
