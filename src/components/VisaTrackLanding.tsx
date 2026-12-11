import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  HelpCircle,
  Languages,
  MessageSquare,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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

  /* Subtracks / Categories (Optional, great for /visa-interview/usa hub) */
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

      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        {/* 1. Modern Architectural Hero Banner */}
        <PageHeroBanner
          breadcrumbs={props.breadcrumbs}
          badge={props.badge}
          title={props.title}
          description={props.description}
          primaryCta={props.primaryCta}
          secondaryCta={props.secondaryCta}
          imageSrc={props.imageSrc}
          imageAlt={props.imageAlt}
          imageBadge={props.imageBadge}
          highlights={props.highlights}
        />

        {/* 2. AEO Quick Summary & Structured Key Facts (Ideal for Search & AI Platforms) */}
        <section className="border-b border-[#E2E8F0] bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#F8FAFC] to-white p-6 shadow-2xs sm:p-9 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Quick Interview Summary
                </div>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A]">
                  {props.aeoSummaryTitle}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#475569] sm:text-[15px]">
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

        {/* Optional Subtracks Showcase (e.g. USA B1/B2, F-1, J-1, H-1B) */}
        {props.subTracks && props.subTracks.length > 0 && (
          <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Available Simulation Tracks
                </div>
                <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  Select Your Specific Visa Category
                </h2>
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {props.subTracks.map((sub) => (
                  <Link
                    key={sub.code}
                    href={sub.href}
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
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 3. Core Evaluation Focus Grid */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <ClipboardCheck className="h-3.5 w-3.5" />
                What Officers Evaluate
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {props.focusSectionTitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">{props.focusSectionSubtitle}</p>
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {props.focusAreas.map((area) => (
                <div
                  key={area.title}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition hover:border-[#2563EB]/30 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0D9488]">
                      <CheckCircle2 className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A]">{area.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#64748B]">{area.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Real Question Coaching: Weak vs. Strong Answers */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <MessageSquare className="h-3.5 w-3.5" />
                Answer Framework Examples
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {props.qaSectionTitle}
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Compare vague, nervous phrasing with clear 2-to-3 sentence responses grounded in your real profile.
              </p>
            </div>

            <div className="mt-9 space-y-5">
              {props.answerComparisons.map((item, idx) => (
                <article
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs"
                >
                  <div className="border-b border-[#E2E8F0] bg-[#F8FAFC]/80 px-6 py-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      Sample Officer Prompt #{idx + 1}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0F172A]">
                      &ldquo;{item.question}&rdquo;
                    </h3>
                  </div>

                  <div className="grid divide-y divide-[#E2E8F0] md:grid-cols-2 md:divide-x md:divide-y-0">
                    <div className="p-5 sm:p-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                        <AlertTriangle className="h-3 w-3" />
                        Avoid Vague Answers
                      </div>
                      <p className="mt-2.5 text-sm leading-6 text-[#64748B]">
                        {item.weakExample}
                      </p>
                    </div>

                    <div className="bg-[#F0FDFA]/30 p-5 sm:p-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0D9488]">
                        <CheckCircle2 className="h-3 w-3" />
                        Clear, Direct Approach
                      </div>
                      <p className="mt-2.5 text-sm leading-6 text-[#0F172A]">
                        {item.strongApproach}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Rubric Scoring & Common Pitfalls */}
        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <BarChart3 className="h-3.5 w-3.5" />
                VisaPrep Assessment Rubric
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
                How Your Session Report Scores Readiness
              </h2>
              <div className="mt-6 space-y-4">
                {props.rubricDimensions.map((dim) => (
                  <div
                    key={dim.name}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#0F172A]">{dim.name}</span>
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                        {dim.weightNote}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-[#64748B]">{dim.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-2xs">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Frequent Interview Pitfalls
                </div>
                <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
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

              <div className="mt-6 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-4 text-xs leading-5 text-[#1E3A8A]">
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

        {/* 6. Comprehensive AEO FAQ Accordion / Cards */}
        <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <HelpCircle className="h-3.5 w-3.5" />
                Frequently Asked Questions
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {props.faqHeading}
              </h2>
            </div>

            <div className="mt-8 space-y-4">
              {props.faqs.map((faq) => (
                <article
                  key={faq.q}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs"
                >
                  <h3 className="text-base font-bold text-[#0F172A]">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">{faq.a}</p>
                </article>
              ))}
            </div>

            {/* Educational Disclaimer */}
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-5 text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong>Independent Educational Disclaimer:</strong> {props.disclaimerText}
              </div>
            </div>

            {/* Related Tracks & Helpful Guides */}
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <Clock className="h-4 w-4 text-[#2563EB]" />
                  Explore Other Visa Tracks
                </h3>
                <div className="mt-4 space-y-2.5">
                  {props.relatedTracks.map((rel) => (
                    <Link
                      key={rel.href}
                      href={rel.href}
                      className="flex items-center justify-between rounded-xl border border-[#E2E8F0] px-4 py-2.5 transition hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#0F172A]">{rel.label}</div>
                        <div className="text-xs text-[#64748B]">{rel.desc}</div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-[#2563EB] p-7 text-white shadow-sm">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    Free Account Setup &bull; Pro &amp; Packs Available
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold">
                    Practice This Visa Interview Out Loud Now
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    Sign in with a 6-digit Email verification code, save your applicant profile, and
                    launch tailored voice practice with a Pro plan or Credit Pack.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={props.primaryCta.href}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#2563EB] transition hover:bg-blue-50"
                  >
                    Start Practicing Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Compare Plans
                  </Link>
                </div>

                {props.relatedArticles && props.relatedArticles.length > 0 && (
                  <div className="mt-6 border-t border-white/20 pt-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-200">
                      <BookOpen className="h-3.5 w-3.5" />
                      Recommended Reading
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs">
                      {props.relatedArticles.map((art) => (
                        <li key={art.href}>
                          <Link href={art.href} className="text-white/95 underline-offset-2 hover:underline">
                            {art.title} &rarr;
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
