import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileWarning,
  Mic,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { LandingFaqSection } from "@/components/landing/LandingFaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "DS-160 Interview Consistency Guide: 15 Fields Officers Cross-Check | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Educational spoken-consistency guide to the 15 DS-160 fields US consular officers cross-check orally at the window—with weak vs. consistent spoken answer examples.",
  path: "/ds-160-interview-consistency-guide",
  image: "/images/landing/usa-embassy-prep-editorial.webp",
  imageAlt:
    "Educational guide showing the 15 DS-160 fields US consular officers cross-check during spoken visa interviews",
  type: "article",
  publishedTime: "2027-01-02T00:00:00Z",
  modifiedTime: "2027-01-02T00:00:00Z",
});

interface Ds160FieldItem {
  num: number;
  section: string;
  fieldName: string;
  windowPrompt: string;
  mismatchTrap: string;
  consistencyRule: string;
}

const FIFTEEN_DS160_FIELDS: Ds160FieldItem[] = [
  {
    num: 1,
    section: "Travel Information",
    fieldName: "Purpose of Trip & Specific Non-Immigrant Visa Class",
    windowPrompt: "\"Why are you traveling to the United States?\"",
    mismatchTrap:
      "Filing as B-2 pleasure/tourism while stating at the window that you are negotiating client contracts, attending paid hands-on training, or looking into academic programs.",
    consistencyRule:
      "Lead sentence one with the exact activity permitted under your selected DS-160 visa class (B-1 business meetings, B-2 tourism/family visit, F-1 academic study, H-1B petition work).",
  },
  {
    num: 2,
    section: "Travel Information",
    fieldName: "Intended Date of Arrival & Length of Stay",
    windowPrompt: "\"When do you plan to travel, and how long will you stay?\"",
    mismatchTrap:
      "Entering '14 days' on the DS-160 months earlier, then casually telling the officer 'Maybe a month or six weeks depending on my relatives.'",
    consistencyRule:
      "State updated, realistic dates if your appointment moved—and explain in half a sentence if dates shifted since DS-160 submission while keeping duration proportionate to your job leave.",
  },
  {
    num: 3,
    section: "Travel Information",
    fieldName: "Address Where You Will Stay in the U.S. & U.S. Point of Contact",
    windowPrompt: "\"Where will you be staying, and who is your contact there?\"",
    mismatchTrap:
      "Listing a Manhattan hotel on the DS-160 when you actually plan to stay with a cousin in New Jersey—or blanking on your conference hotel/campus city.",
    consistencyRule:
      "Know the exact city, host relationship (or hotel/university dorm), and why that location fits your itinerary.",
  },
  {
    num: 4,
    section: "Travel Information",
    fieldName: "Person / Entity Paying for Your Trip (Sponsor Field)",
    windowPrompt: "\"Who is paying for your trip or tuition?\"",
    mismatchTrap:
      "DS-160 lists 'Self', yet at the window you say 'My brother in Dallas bought my ticket and is sponsoring everything' (or vice versa).",
    consistencyRule:
      "Match the DS-160 payer entry 100%. If self-funded while staying at a relative's home, state clearly: 'I am paying my own flights and travel costs; I will stay at my sister's home.'",
  },
  {
    num: 5,
    section: "Travel Companions",
    fieldName: "Persons Traveling With You",
    windowPrompt: "\"Are you traveling alone or with family/colleagues?\"",
    mismatchTrap:
      "Checking 'No' on travel companions on the DS-160 when your spouse, parents, or co-worker are traveling on the exact same flight itinerary.",
    consistencyRule:
      "State cleanly who is traveling with you right now—and equally important, which immediate family members are remaining at home as return ties.",
  },
  {
    num: 6,
    section: "Present Work / Education",
    fieldName: "Primary Occupation & Current Employer / School Name",
    windowPrompt: "\"Where do you work right now, and how long have you been there?\"",
    mismatchTrap:
      "Changing employers after submitting the DS-160 without clarifying the transition, or listing 'Business' without naming your actual registered enterprise.",
    consistencyRule:
      "State your exact employer or registered firm name and start date matching your DS-160 work block.",
  },
  {
    num: 7,
    section: "Present Work / Education",
    fieldName: "Monthly Income in Local Currency (Does Applicable)",
    windowPrompt: "\"What is your monthly salary or business income?\"",
    mismatchTrap:
      "Entering annual package instead of monthly pay—or quoting household/gross turnover orally when your DS-160 shows net personal monthly PKR/INR earnings.",
    consistencyRule:
      "Verify the exact local-currency monthly number typed on your DS-160 before interview day and state that exact monthly figure (plus approximate USD equivalent if helpful).",
  },
  {
    num: 8,
    section: "Present Work / Education",
    fieldName: "Brief Description of Current Duties",
    windowPrompt: "\"Tell me what you actually do day-to-day in your role.\"",
    mismatchTrap:
      "Having an agent paste generic corporate buzzwords on the DS-160, then giving a completely different one-word answer ('I handle accounts') at the booth.",
    consistencyRule:
      "Summarize your core daily responsibility, team/client scope, and tenure in two concrete plain-English sentences aligned with your DS-160 duties summary.",
  },
  {
    num: 9,
    section: "Previous Work / Education",
    fieldName: "Previous Employment & Timeline Gaps (Last 5 Years)",
    windowPrompt: "\"What were you doing between 2023 and 2025 after graduation?\"",
    mismatchTrap:
      "Omitting a prior job on the DS-160 and mentioning it casually during the interview—or freezing on an unexplained 18-month career gap.",
    consistencyRule:
      "Walk through your post-graduation timeline chronologically so spoken dates match your DS-160 work history.",
  },
  {
    num: 10,
    section: "Previous Work / Education",
    fieldName: "Educational Background, Major & Graduation Dates",
    windowPrompt: "\"When did you complete your bachelor's degree, and what was your major?\"",
    mismatchTrap:
      "Misstating graduation year or failing to connect prior academic coursework to a new F-1 graduate specialization or H-1B specialty occupation.",
    consistencyRule:
      "Know your exact degree title, graduation month/year, and how it bridges logically to your U.S. study or work track.",
  },
  {
    num: 11,
    section: "Family Information",
    fieldName: "Immediate Relatives in the United States & Their Legal Status",
    windowPrompt: "\"Do you have any brothers, sisters, children, or parents in the U.S.?\"",
    mismatchTrap:
      "Hesitating, claiming 'none' when a sibling is listed on the DS-160, or not knowing whether your U.S. sibling holds H-1B, F-1, LPR (Green Card), or U.S. Citizenship.",
    consistencyRule:
      "Answer immediately and truthfully with relationship, U.S. city, and legal immigration status matching your DS-160 family disclosure.",
  },
  {
    num: 12,
    section: "Family Information",
    fieldName: "Other Extended Relatives in the United States",
    windowPrompt: "\"Any other relatives or family friends living in the city you're visiting?\"",
    mismatchTrap:
      "Denying extended family in Chicago when your itinerary spends 15 days in a residential Chicago suburb where an uncle lives.",
    consistencyRule:
      "Be transparent about extended relatives if visiting them; honesty paired with strong home ties always beats evasive answers.",
  },
  {
    num: 13,
    section: "Previous U.S. Travel",
    fieldName: "Prior U.S. Visits, Lengths of Stay & Timely Departures",
    windowPrompt: "\"Have you been to the United States before, and how long did you stay last time?\"",
    mismatchTrap:
      "Saying 'I stayed three weeks' when CBP entry/exit records and your DS-160 show a 5-month stay on a previous B1/B2 visit.",
    consistencyRule:
      "State exact prior stay durations accurately and Be ready to explain any long lawful stay calmly (e.g., pandemic flight suspension or remote parental holiday).",
  },
  {
    num: 14,
    section: "Previous U.S. Travel",
    fieldName: "Prior U.S. Visa Refusals (INA 214(b) / 221(g)) & Lost Visas",
    windowPrompt: "\"Have you ever been refused a U.S. visa before, and what changed since then?\"",
    mismatchTrap:
      "Checking 'No' after a 214(b) refusal years ago on an older passport—or blaming the previous officer orally.",
    consistencyRule:
      "Always disclose every prior U.S. refusal on your DS-160 and pivot calmly at the window to verifiable milestones achieved since that date.",
  },
  {
    num: 15,
    section: "Previous Travel & Petitions",
    fieldName: "5-Year International Travel History & Immigrant Petitions (I-130 / I-140)",
    windowPrompt: "\"Which other countries have you traveled to, and has anyone ever filed an immigrant petition for you?\"",
    mismatchTrap:
      "Forgetting a family I-130 sibling petition filed 8 years ago or blanking on recent short trips already listed on the DS-160.",
    consistencyRule:
      "Confirm whether any I-130 or I-140 was ever filed on your behalf before interviewing, and summarize your 5-year travel record cleanly in one sentence.",
  },
];

const SPOKEN_COMPARISONS = [
  {
    fieldBadge: "Field #7 • Monthly Income in Local Currency",
    prompt: "\"What is your monthly income, and how are you funding a 12-day New York trip?\"",
    weakSpoken:
      "\"I make around 8.5 million rupees a year including family rental property and bonuses, and I have plenty of money in my bank account.\"",
    whyItFails:
      "The DS-160 asks for personal MONTHLY income (e.g., PKR 420,000 or ₹1,85,000). Switching suddenly to inflated annual household figures makes the officer suspect exaggeration.",
    consistentSpoken:
      "\"Matching my DS-160, my net monthly salary as Senior Operations Manager is PKR 420,000—about $1,500—and I am paying for this $2,900 12-day New York itinerary from my seasoned personal salary savings.\"",
  },
  {
    fieldBadge: "Field #8 • Brief Description of Employer Duties",
    prompt: "\"What exactly are your responsibilities at your current company?\"",
    weakSpoken:
      "\"I work in IT management and handle client projects for my company.\"",
    whyItFails:
      "Too vague to verify whether you actually hold the senior position claimed on your DS-160.",
    consistentSpoken:
      "\"I lead an eight-person QA automation team at Systems Tech, overseeing payment-gateway release testing for three regional banks over the past four years.\"",
  },
  {
    fieldBadge: "Field #4 & #11 • Trip Payer & U.S. Relatives",
    prompt: "\"Do you have relatives in the U.S., and are they paying for your visit?\"",
    weakSpoken:
      "\"No close relatives—well, my sister lives in Virginia on H-1B, and she might cover our domestic tickets once we reach there.\"",
    whyItFails:
      "Initial hesitation looks deceptive, and 'she might cover tickets' contradicts a DS-160 marked 'Self-Funded'.",
    consistentSpoken:
      "\"Yes, my elder sister lives in Arlington, Virginia on an H-1B visa. As declared on my DS-160, I am paying for my own round-trip flights and travel expenses, and I will visit her family for five days during my two-week vacation.\"",
  },
  {
    fieldBadge: "Field #14 • Prior U.S. Visa Refusals",
    prompt: "\"Have you applied for a U.S. visa previously?\"",
    weakSpoken:
      "\"Yes, once for F-1 two years ago, the officer rejected me under 214(b) without even reading my sponsor documents.\"",
    whyItFails:
      "Defensive tone criticizing the prior adjudication while offering zero insight into current ties.",
    consistentSpoken:
      "\"Yes, I was refused an F-1 visa under Section 214(b) in 2024. Since then I completed my Master's locally, joined Unilever as a Brand Finance Analyst 18 months ago, and am now attending a five-day corporate leadership workshop in Chicago funded by my employer.\"",
  },
];

const DS160_GUIDE_FAQS = [
  {
    q: "Is VisaPrepAI DS-160 form-filing software or affiliated with CEAC / the U.S. government?",
    a: "No. VisaPrepAI is strictly an independent educational AI voice interview simulator—NOT DS-160 form-filing software, NOT an immigration law firm, and completely unaffiliated with the U.S. Department of State (ceac.state.gov) or any U.S. Embassy. Official DS-160 forms must only be completed and submitted on the U.S. government's official CEAC portal.",
  },
  {
    q: "Do I ever upload my DS-160 PDF, confirmation barcode, or passport number to VisaPrepAI?",
    a: "Never. VisaPrepAI uses privacy-first high-level profile setup (visa category, general occupation/study track, funding type) and never requests your DS-160 Application ID (AA00...), passport number, or bank statements.",
  },
  {
    q: "What should I do if my salary, job, or travel dates changed after I submitted my DS-160?",
    a: "Never lie to match outdated text, and never guess legal procedures blindly. Review official U.S. Embassy / USTravelDocs instructions on whether to submit an updated DS-160 barcode prior to biometrics/VAC, and at the consular window explain any legitimate chronological update (such as an annual salary appraisal or shifted flight dates) calmly in one factual sentence.",
  },
  {
    q: "Why do consular officers ask questions whose answers are already typed on my DS-160?",
    a: "Oral verification is the core of U.S. non-immigrant adjudication. Asking you out loud tests spontaneous recall, confirms an agent did not fabricate your profile, and lets the officer probe nuance around intent, finances, and Section 214(b) home-country ties in under 3 minutes.",
  },
  {
    q: "How can I test my spoken DS-160 consistency before my interview morning?",
    a: "Review your saved DS-160 PDF copy against the 15 fields on this page, then launch a live voice simulation on VisaPrepAI's US B1/B2 (/b1-b2-visa) or US F-1 (/f1-visa) track—starting with 1 Free 3-Minute Diagnostic—to catch hesitation or conflicting numbers out loud.",
  },
];

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "DS-160 Interview Consistency Guide: 15 Fields US Consular Officers Cross-Check Orally",
  description:
    "Educational spoken-consistency guide teaching how U.S. consular officers cross-examine 15 critical DS-160 fields during B1/B2, F-1, and H-1B interviews.",
  image: [`${SITE_URL}/images/landing/usa-embassy-prep-editorial.webp`],
  datePublished: "2027-01-02T00:00:00Z",
  dateModified: "2027-01-02T00:00:00Z",
  author: {
    "@type": "Organization",
    name: "VisaPrepAI Editorial Team",
    url: `${SITE_URL}/editorial-policy`,
  },
  publisher: {
    "@type": "Organization",
    name: "VisaPrepAI",
    url: SITE_URL,
  },
  mainEntityOfPage: `${SITE_URL}/ds-160-interview-consistency-guide`,
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "United States Visas",
      item: `${SITE_URL}/visa-interview/usa`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "DS-160 Spoken Consistency Guide",
      item: `${SITE_URL}/ds-160-interview-consistency-guide`,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: DS160_GUIDE_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Ds160InterviewConsistencyGuidePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }}
      />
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
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-24 pb-12 sm:pt-28 sm:pb-16">
          <HeroBackgroundBackdrop />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav
              className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2563EB] hover:underline">
                Home
              </Link>
              <span className="text-slate-300">/</span>
              <Link href="/visa-interview/usa" className="hover:text-[#2563EB] hover:underline">
                United States Visas
              </Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">DS-160 Interview Consistency Guide</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Educational Spoken-Alignment Guide • B1/B2, F-1, J-1 &amp; H-1B</span>
            </div>

            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.8rem]">
              DS-160 Interview Consistency Guide: 15 Critical Fields US Consular Officers Cross-Check Out Loud
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-7 text-[#475569] sm:text-[17px]">
              Before you say &ldquo;Good morning&rdquo; at the U.S. Embassy window, the consular
              officer has already scanned your submitted DS-160 on their monitor. Learn the exact 15
              form fields officers verify orally—and practice eliminating accidental spoken
              contradictions that trigger INA Section 214(b) refusals.
            </p>

            {/* STRICT COMPLIANCE NOTICE ABOVE THE FOLD */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-6 text-amber-950 sm:text-[13px]">
              <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong>Important Educational Notice:</strong> VisaPrepAI is{" "}
                <strong>NOT DS-160 form-filing software</strong>, does not fill out, review, or
                submit CEAC DS-160 applications, never asks for your DS-160 Application ID or
                passport number, and is <strong>completely unaffiliated with the U.S. Department of
                State or U.S. government</strong>. Official DS-160 filing takes place exclusively on{" "}
                <code>ceac.state.gov</code>. This guide teaches spoken interview consistency after
                you have prepared your own truthful application.
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/b1-b2-visa"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.45)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
              >
                <Mic className="h-4 w-4" />
                <span>Practice B1/B2 Spoken Consistency</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/f1-visa"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
              >
                <span>Practice F-1 Student Consistency</span>
                <ArrowRight className="h-4 w-4 text-[#2563EB]" />
              </Link>
            </div>
          </div>
        </section>

        {/* All 15 Critical DS-160 Cross-Checked Fields */}
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <ClipboardList className="h-4 w-4" />
                <span>The 15-Field Window Cross-Check</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                15 DS-160 Entries You Must Know Effortlessly Without Looking at Notes
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Especially if a relative or travel consultant helped type your DS-160, open your
                saved application copy tonight and verify every single one of these 15 entries before
                rehearsing out loud:
              </p>
            </div>

            <div className="mt-9 space-y-4">
              {FIFTEEN_DS160_FIELDS.map((item) => (
                <article
                  key={item.num}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-7 min-w-[42px] items-center justify-center rounded-full bg-[#EFF6FF] px-2.5 text-xs font-extrabold text-[#1D4ED8]">
                        #{item.num}
                      </span>
                      <h3 className="text-base font-extrabold text-[#0F172A] sm:text-lg">
                        {item.fieldName}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-0.5 text-[11px] font-semibold text-[#64748B]">
                      DS-160: {item.section}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm font-semibold text-[#1D4ED8]">
                    Typical Oral Probe: {item.windowPrompt}
                  </p>

                  <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-3.5 text-xs leading-5 text-rose-950">
                      <strong className="text-rose-800">Common Spoken Contradiction: </strong>
                      {item.mismatchTrap}
                    </div>
                    <div className="rounded-xl border border-teal-200/80 bg-[#F0FDFA]/60 p-3.5 text-xs leading-5 text-[#0F172A]">
                      <strong className="text-[#0D9488]">Spoken Alignment Rule: </strong>
                      {item.consistencyRule}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Weak vs. Consistent Spoken Answer Examples */}
        <section className="border-b border-[#E2E8F0] bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Spoken Consistency Lab</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Weak (Contradictory) vs. Consistent Spoken Answers at the Window
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Compare how minor verbal carelessness creates doubt—and how two calm, accurate
                sentences reinforce total DS-160 credibility:
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {SPOKEN_COMPARISONS.map((cmp) => (
                <article
                  key={cmp.fieldBadge}
                  className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xs"
                >
                  <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                      {cmp.fieldBadge}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0F172A]">
                      Officer: {cmp.prompt}
                    </h3>
                  </div>

                  <div className="grid divide-y divide-[#E2E8F0] md:grid-cols-2 md:divide-x md:divide-y-0">
                    <div className="p-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Contradictory / Vague Answer
                      </span>
                      <p className="mt-3 text-sm leading-6 text-[#475569] italic">
                        {cmp.weakSpoken}
                      </p>
                      <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-rose-900">
                        <strong>Why Officers Probe or Refuse:</strong> {cmp.whyItFails}
                      </p>
                    </div>

                    <div className="bg-[#F0FDFA]/35 p-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0D9488]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        DS-160-Consistent Spoken Answer
                      </span>
                      <p className="mt-3 text-sm font-medium leading-6 text-[#0F172A]">
                        {cmp.consistentSpoken}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Conversion Bridge to B1/B2 & F-1 Simulators */}
            <div className="mt-12 rounded-[32px] bg-[#071D45] px-6 py-10 text-white sm:px-10 sm:py-12">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-sky-200">
                    Test Your Spoken Recall Out Loud
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Checked Your 15 DS-160 Fields? Now Rehearse Them Under Voice Pressure
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-200">
                    Reading your DS-160 silently feels easy—speaking exact figures out loud when an
                    officer interrupts is different. Start with{" "}
                    <strong>1 Free 3-Minute Diagnostic</strong>, or run 1 to 5 full simulations with
                    our <strong>$5 1-Interview Trial Pack</strong> or <strong>$15 10-Credit Pack</strong>.
                  </p>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-5">
                  <Link
                    href="/b1-b2-visa"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-[#0F172A] transition hover:bg-sky-50"
                  >
                    <span>Launch US B1/B2 Consistency Simulator</span>
                    <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                  </Link>
                  <Link
                    href="/f1-visa"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                  >
                    <span>Launch US F-1 Student Simulator</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                    rel="nofollow"
                    className="text-center text-xs font-semibold text-sky-300 underline hover:text-white"
                  >
                    Or sign in directly for your Free 3-Minute Voice Diagnostic &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <LandingFaqSection
          config={{
            eyebrow: "DS-160 & Interview Alignment FAQs",
            heading: "Frequently Asked Questions About DS-160 Spoken Consistency",
            subtitle:
              "Clear answers on what VisaPrepAI does (and does not do) and how to prepare safely.",
            items: DS160_GUIDE_FAQS,
          }}
        />

        {/* Related Hubs & Strict Non-Affiliation Disclaimer */}
        <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                  <Compass className="h-4 w-4 text-[#2563EB]" />
                  <span>Practice Your U.S. Visa Category Next</span>
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <Link
                    href="/b1-b2-visa"
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A]">US B1/B2 Visitor</div>
                    <p className="mt-1 text-xs text-[#64748B]">Tourism, family &amp; business meetings</p>
                  </Link>
                  <Link
                    href="/f1-visa"
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A]">US F-1 Student</div>
                    <p className="mt-1 text-xs text-[#64748B]">Form I-20 math &amp; study plans</p>
                  </Link>
                  <Link
                    href="/section-214b-refusal-mock-interview"
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A]">214(b) Re-Applicant</div>
                    <p className="mt-1 text-xs text-[#64748B]">Prior vs. updated DS-160 drills</p>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-5">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                  <BookOpen className="h-4 w-4 text-[#0D9488]" />
                  <span>Regional US Embassy Guides</span>
                </h2>
                <ul className="mt-4 divide-y divide-slate-100 text-sm font-semibold text-[#1E293B]">
                  <li className="py-2.5 first:pt-0">
                    <Link
                      href="/us-visa-interview-preparation-pakistan"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>US Visa Interview Prep Pakistan (Islamabad &amp; Karachi)</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                  <li className="py-2.5">
                    <Link
                      href="/us-visa-interview-preparation-india"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>US Visa Interview Practice India (All 5 Consulates)</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                  <li className="py-2.5 last:pb-0">
                    <Link
                      href="/f1-visa-interview-questions"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>25 US F-1 Student Visa Questions &amp; AI Scoring Rubric</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-xs leading-6 text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong>Strict Non-Government &amp; Non-Filing Disclaimer:</strong> VisaPrepAI is an
                independent educational AI voice interview simulator. We are{" "}
                <strong>NOT DS-160 form-filing software</strong>, we do not offer immigration legal
                advice, and we are not affiliated with the U.S. Department of State, CEAC, USCIS, or
                any U.S. Embassy. Always consult official U.S. government resources at{" "}
                <code>travel.state.gov</code> and <code>ceac.state.gov</code>.
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
