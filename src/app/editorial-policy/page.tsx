import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenCheck, CheckCircle2, ExternalLink, ShieldAlert } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial Policy & Research Standards",
  description:
    "How VisaPrepAI researches official consular guidance, verifies visa interview preparation guides, and separates speaking practice from legal advice.",
  path: "/editorial-policy",
});

const OFFICIAL_AUTHORITIES = [
  {
    region: "United States (B1/B2, F-1, J-1, Work)",
    agency: "U.S. Department of State — Bureau of Consular Affairs",
    url: "https://travel.state.gov/content/travel/en/us-visas.html",
  },
  {
    region: "United Kingdom (Student Route & Standard Visitor)",
    agency: "UK Visas and Immigration (UKVI) — GOV.UK",
    url: "https://www.gov.uk/browse/visas-immigration",
  },
  {
    region: "Canada (Study Permit, TRV & CBSA Port of Entry)",
    agency: "Immigration, Refugees and Citizenship Canada (IRCC)",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
  },
  {
    region: "Australia (Subclass 500 Genuine Student & Subclass 600)",
    agency: "Australian Government — Department of Home Affairs",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
  },
  {
    region: "Schengen Area (Type C Short-Stay Visas)",
    agency: "European Commission — Migration and Home Affairs (Schengen Visa)",
    url: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Editorial Policy",
      item: `${SITE_URL}/editorial-policy`,
    },
  ],
};

export default function EditorialPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <SiteHeader />

      <main id="main-content" className="mx-auto max-w-3xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#2563EB] hover:underline">Home</Link>
          <span className="text-slate-300">/</span>
          <span className="font-semibold text-[#0F172A]">Editorial Policy</span>
        </nav>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
          <BookOpenCheck className="h-3.5 w-3.5" />
          Research, Verification &amp; Independence
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
          Editorial Policy &amp; Review Standards
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Visa, academic, and career interviews affect major life plans. Because immigration rules
          are high-stakes topics, every guide and track page published on{" "}
          <strong>{SITE_DOMAIN}</strong> follows strict sourcing, truthfulness, and non-affiliation
          rules.
        </p>

        <div className="mt-8 space-y-8 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">
              1. Primary Government &amp; Institutional Sources First
            </h2>
            <p className="mt-2">
              Whenever an article or landing page references visa categories, required forms (such as
              DS-160, Form I-20, UKVI CAS, Canadian DLI Letters of Acceptance, or Australia&apos;s
              Genuine Student requirement), or interview procedures, our writers verify factual
              statements directly against published government documentation rather than forums or
              rumors:
            </p>
            <div className="mt-4 space-y-2.5">
              {OFFICIAL_AUTHORITIES.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 transition hover:border-[#2563EB]/40"
                >
                  <div>
                    <div className="text-xs font-bold text-[#1D4ED8]">{src.region}</div>
                    <div className="text-sm font-semibold text-[#0F172A]">{src.agency}</div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                </a>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              2. Truthful Communication Coaching — Never Fabricated Answers
            </h2>
            <p className="mt-2">
              Our sample &ldquo;Weak vs. Strong&rdquo; dialogues teach structure, conciseness, and
              profile consistency—never fabrication. Every example explicitly reminds applicants to
              adapt structure to their own genuine dates, sponsors, employers, and academic records.
              We never publish &ldquo;guaranteed approval scripts,&rdquo; invented embassy approval
              statistics, or unverified testimonials.
            </p>
          </section>

          <section id="editorial-team">
            <h2 className="text-lg font-bold text-slate-900">
              3. Editorial Accountability &amp; Review Workflow
            </h2>
            <p className="mt-2">
              Every VisaPrepAI article goes through a four-stage workflow before publication and
              whenever official requirements change:
            </p>
            <ul className="mt-3 space-y-2">
              {[
                "Primary-source check against current embassy, ministry, or university guidance.",
                "Communication review by Nadia Siddiqui (Lead Interview & Consular Research Editor) for 2-to-3 sentence spoken clarity and rubric alignment.",
                "Clear separation between general interview communication advice and verified VisaPrepAI simulator features.",
                "Dated revision stamps whenever policy terminology (such as Australia's replacement of GTE with the Genuine Student requirement) changes.",
              ].map((step) => (
                <li key={step} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <h2 className="text-base font-bold text-amber-950">
                  4. Clear Boundary: Not Legal Immigration Advice
                </h2>
                <p className="mt-1 text-xs leading-6 text-amber-900">
                  VisaPrepAI is an independent educational speaking simulator, not a law firm,
                  licensed immigration consultant, or government partner. Applicants with complex
                  admissibility, prior refusal, or petition questions should consult official
                  embassy instructions or a qualified immigration attorney.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">5. Corrections &amp; Feedback</h2>
            <p className="mt-2">
              Spot an outdated policy detail or broken official link in any of our{" "}
              <Link href="/blog" className="font-semibold text-[#2563EB] hover:underline">
                blog guides
              </Link>{" "}
              or{" "}
              <Link href="/visa-interview" className="font-semibold text-[#2563EB] hover:underline">
                visa track pages
              </Link>
              ? Submit a note through our{" "}
              <Link
                href="/contact?topic=editorial_feedback"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                Editorial &amp; Support Contact Form
              </Link>{" "}
              and our editorial desk will verify and update the article promptly.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
