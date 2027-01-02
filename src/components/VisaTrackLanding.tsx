import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Languages,
  Sparkles,
} from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { LandingFaqSection } from "@/components/landing/LandingFaqSection";
import { LandingFinalCtaBanner } from "@/components/landing/LandingFinalCtaBanner";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingInteractiveAnswerLab } from "@/components/landing/LandingInteractiveAnswerLab";
import { LandingProductShowcase } from "@/components/landing/LandingProductShowcase";
import type { HeroVariant, LandingHeroConfig } from "@/components/landing/types";
import { SITE_URL } from "@/lib/site";

export interface VisaFocusCard {
  title: string;
  detail: string;
}

export interface VisaAnswerComparison {
  question: string;
  weakExample: string;
  strongApproach: string;
}

export interface VisaQuickFact {
  label: string;
  value: string;
}

export interface VisaFaqItem {
  q: string;
  a: string;
}

export interface VisaRelatedLink {
  href: string;
  label: string;
  desc: string;
}

export interface VisaTrackLandingProps {
  canonicalPath: string;
  breadcrumbs: { label: string; href?: string }[];
  heroVariant?: HeroVariant;
  floatingPrompt?: LandingHeroConfig["floatingPrompt"];
  productPreviewSrc?: string;
  badge: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  imageSrc: string;
  imageAlt: string;
  imageBadge: string;
  highlights: string[];

  /* AEO Quick Summary Block */
  aeoSummaryTitle: string;
  aeoDirectAnswer: string;
  quickFacts: VisaQuickFact[];

  /* Core Evaluation Cards */
  focusSectionTitle: string;
  focusSectionSubtitle: string;
  focusAreas: VisaFocusCard[];

  /* Subtracks / Categories (Optional) */
  subTracks?: {
    code: string;
    title: string;
    desc: string;
    href: string;
  }[];

  /* Question & Answer Coaching */
  qaSectionTitle: string;
  answerComparisons: VisaAnswerComparison[];

  /* Mistakes to Avoid & Rubric Focus */
  commonMistakes: string[];
  rubricDimensions: { name: string; weightNote: string; focus: string }[];

  /* FAQ AEO Section */
  faqHeading: string;
  faqs: VisaFaqItem[];

  /* Related Guides & Footer Disclaimer */
  relatedTracks: VisaRelatedLink[];
  relatedArticles?: { href: string; title: string }[];
  disclaimerText: string;
}

export function VisaTrackLanding(props: VisaTrackLandingProps) {
  const canonicalUrl = `${SITE_URL}${props.canonicalPath}`;
  const heroVariant: HeroVariant = props.heroVariant || "cinematic";

  const normalizedPrimaryHref = props.primaryCta.href.replace(/^\/register/, "/login");

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: props.breadcrumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.label,
      item: crumb.href ? `${SITE_URL}${crumb.href}` : canonicalUrl,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: props.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: props.title,
    description: props.description,
    serviceType: "AI Visa Interview Practice Simulator",
    url: canonicalUrl,
    provider: {
      "@type": "Organization",
      name: "VisaPrepAI",
      url: SITE_URL,
    },
    areaServed: "Worldwide",
  };

  const answerScenarios = props.answerComparisons.map((item, idx) => ({
    id: `prompt-${idx + 1}`,
    category: `Prompt #${idx + 1}`,
    question: item.question,
    officerContext:
      "Compare vague, unverified phrasing against a concise, factual answer aligned with your application documents.",
    weakAnswer: item.weakExample,
    weakIssue:
      "Vague or incomplete statements invite skeptical follow-ups and undermine confidence during brief consular exchanges.",
    strongAnswer: item.strongApproach,
    whyItWorks:
      "Leads directly with specific, verifiable facts—matching your submitted forms in 2 to 3 crisp spoken sentences.",
    idealPacing: "12–18 seconds",
  }));

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <SiteHeader overlayHero={heroVariant === "split"} />

      <main id="main-content" className="flex-1">
        {/* 1. Distinct Full-Bleed Nano Banana Hero Section */}
        <LandingHero
          pagePath={props.canonicalPath}
          breadcrumbs={props.breadcrumbs}
          hero={{
            variant: heroVariant,
            badge: props.badge,
            title: props.title,
            description: props.description,
            primaryCta: {
              label: props.primaryCta.label,
              href: normalizedPrimaryHref,
            },
            secondaryCta: props.secondaryCta,
            benefits: props.highlights,
            imageSrc: props.imageSrc,
            imageAlt: props.imageAlt,
            imageBadge: props.imageBadge,
            floatingPrompt: props.floatingPrompt,
            productPreviewSrc: props.productPreviewSrc,
          }}
        />

        {/* 2. Topic Introduction & Structured Key Facts */}
        <section className="border-b border-[#E2E8F0] bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#F8FAFC] to-white p-6 shadow-2xs sm:p-9 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Quick Interview Summary</span>
                </div>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                  {props.aeoSummaryTitle}
                </h2>
                <p className="mt-3.5 text-sm leading-7 text-[#475569] sm:text-[15.5px]">
                  {props.aeoDirectAnswer}
                </p>
              </div>

              <div className="lg:col-span-5">
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {props.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3"
                    >
                      <dt className="text-xs font-semibold text-[#64748B]">{fact.label}</dt>
                      <dd className="text-right text-xs font-bold text-[#0F172A]">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Optional Subtracks Showcase */}
        {props.subTracks && props.subTracks.length > 0 && (
          <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Available Simulation Tracks
                </div>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  Select Your Specific Visa Category
                </h2>
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {props.subTracks.map((sub) => {
                  const targetHref = sub.href.replace(/^\/register/, "/login");
                  const shouldNoFollow = /^\/(login|register|dashboard)/.test(targetHref);
                  return (
                    <Link
                      key={sub.code}
                      href={targetHref}
                      rel={shouldNoFollow ? "nofollow" : undefined}
                      className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
                          {sub.code}
                        </span>
                        <h3 className="mt-3 text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                          {sub.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-[#64748B]">{sub.desc}</p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                        Start {sub.code} Practice <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 3. Interactive Before/After Answer Coaching Lab */}
        <LandingInteractiveAnswerLab
          pagePath={props.canonicalPath}
          config={{
            eyebrow: "Interactive Answer Coaching Lab",
            title: props.qaSectionTitle,
            subtitle:
              "Click each sample question below to compare a vague, nervous answer with a clear, direct response grounded in your real facts.",
            scenarios: answerScenarios,
            practiceCta: {
              label: props.primaryCta.label,
              href: normalizedPrimaryHref,
              location: "track_answer_lab_cta",
            },
          }}
        />

        {/* 4. Asymmetric Evaluation Focus Section */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <ClipboardCheck className="h-4 w-4" />
                <span>What Officers Evaluate</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                {props.focusSectionTitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#475569]">{props.focusSectionSubtitle}</p>
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {props.focusAreas.map((area, idx) => (
                <div
                  key={area.title}
                  className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition hover:border-[#2563EB]/35 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="font-mono text-xl font-extrabold text-[#2563EB]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-[#0F172A]">{area.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#475569]">{area.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Dark-Navy Atmospheric Real Product Experience Showcase */}
        <LandingProductShowcase
          pagePath={props.canonicalPath}
          config={{
            eyebrow: "Inside VisaPrepAI",
            title: "Rehearse Out Loud With Instant Structured Scoring",
            subtitle:
              "Preview real product screens from VisaPrepAI. Practice natural voice conversations, catch factual mismatches early, and review concrete answer improvements after every run.",
            highlights: [
              "Adaptive follow-up questions tailored to your exact preparation profile",
              "Instant rubric scores, consistency checks & stronger phrasing tips",
              "11 practice languages supported (English, Urdu, Hindi, Arabic, Punjabi & more)",
              "Mobile Browser Web App (Android & iOS — No Download Needed)",
            ],
            screens: [
              {
                id: "readiness-report",
                label: "Readiness Report",
                title: "Detailed Post-Session Readiness Rubric",
                caption:
                  "Review dimension-by-dimension clarity, consistency checks, and targeted improvement suggestions immediately.",
                src: "/media/screenshots/visaprep-report.webp",
                alt: "VisaPrepAI structured readiness score report",
              },
              {
                id: "guided-setup",
                label: "Guided Setup",
                title: "Country, Visa Track & Profile Setup",
                caption:
                  "Configure your destination embassy, visa category, and language in under a minute without sharing sensitive IDs.",
                src: "/media/screenshots/visaprep-setup-hi.webp",
                alt: "VisaPrepAI guided setup wizard",
              },
              {
                id: "voice-room",
                label: "Voice Room",
                title: "Live AI Voice Interview Room",
                caption:
                  "Speak directly with a calm, realistic AI interviewer built for concise real-world consular pacing.",
                src: "/media/screenshots/visaprep-interview-room.webp",
                alt: "VisaPrepAI live voice mock interview room",
              },
            ],
            primaryCta: {
              label: props.primaryCta.label,
              href: normalizedPrimaryHref,
              location: "track_product_showcase_primary",
            },
            secondaryCta: {
              label: "Compare Plans",
              href: "/pricing",
              location: "track_product_showcase_pricing",
            },
          }}
        />

        {/* 6. Rubric Scoring & Common Pitfalls */}
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="rounded-3xl border border-[#DBEAFE] bg-white p-7 shadow-2xs">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <BarChart3 className="h-3.5 w-3.5" />
                <span>VisaPrepAI Assessment Rubric</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F172A]">
                How Your Session Report Scores Readiness
              </h2>
              <div className="mt-6 space-y-3.5">
                {props.rubricDimensions.map((dim) => (
                  <div
                    key={dim.name}
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0F172A]">{dim.name}</span>
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                        {dim.weightNote}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-[#475569]">{dim.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-2xs">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  <span>Frequent Interview Pitfalls</span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0F172A]">
                  Mistakes This Simulation Catches Early
                </h2>
                <ul className="mt-6 space-y-3">
                  {props.commonMistakes.map((mistake) => (
                    <li
                      key={mistake}
                      className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/75 p-4 text-xs leading-5 text-[#1E3A8A]">
                <div className="flex items-center gap-1.5 font-bold">
                  <Languages className="h-4 w-4 text-[#2563EB]" />
                  <span>11 Live Practice Languages Supported</span>
                </div>
                <p className="mt-1 text-[#475569]">
                  Clarify your story in Urdu, Hindi, Arabic, Spanish, French, or English—then switch
                  to English for realistic consular pacing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Interactive Accessible FAQ Accordion */}
        <LandingFaqSection
          config={{
            eyebrow: "Frequently Asked Questions",
            heading: props.faqHeading,
            items: props.faqs,
          }}
        />

        {/* 8. Full-Width Atmospheric Final Conversion Banner + Related Guides + Disclaimer */}
        <LandingFinalCtaBanner
          pagePath={props.canonicalPath}
          config={{
            eyebrow: "Free Account Setup • Pro & Credit Packs Available",
            title: "Practice This Visa Interview Out Loud Now",
            description:
              "Sign in with a 6-digit email verification code, save your applicant profile, and rehearse tailored voice follow-ups before appointment day.",
            primaryCta: {
              label: props.primaryCta.label,
              href: normalizedPrimaryHref,
              location: "track_final_cta_primary",
            },
            secondaryCta: {
              label: "Compare Plans",
              href: "/pricing",
              location: "track_final_cta_pricing",
            },
            reassurancePoints: [
              "1 Free 3-Min Diagnostic included",
              "Mobile Browser Web App (Android & iOS — No Download Needed)",
              "Instant structured feedback",
            ],
            backgroundImageSrc: "/marketing/cta_airplane_sky.webp",
            relatedTracks: props.relatedTracks,
            relatedArticles: props.relatedArticles,
            disclaimerText: props.disclaimerText,
          }}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
