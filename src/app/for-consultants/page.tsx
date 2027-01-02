import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Globe2,
  Handshake,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { LandingFaqSection } from "@/components/landing/LandingFaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "AI Visa Mock Interview Partner Program for Education Consultants | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Partner with VisaPrepAI for your study-abroad or visa consultancy in Pakistan, India, Bangladesh, Nepal & UAE. Claim 10 free B2B pilot credits, earn 20% revenue share, or scale with $199/mo agency plans.",
  path: "/for-consultants",
  image: "/images/landing/uk-hero-bg.webp",
  imageAlt:
    "Study-abroad education counselor reviewing 4-pillar student visa interview readiness reports on VisaPrepAI",
});

const AGENCY_MODELS = [
  {
    badge: "Step 1 • Zero-Cost Agency Trial",
    title: "10 Complimentary B2B Pilot Credits",
    priceLabel: "$0 Agency Pilot",
    priceSub: "Test with 5 real students × 2 credits each",
    description:
      "Evaluate VisaPrepAI across your upcoming US F-1, UK Pre-CAS, Australia Subclass 500 GS, Canada, or US B1/B2 cohort before committing a rupee or dollar.",
    bullets: [
      "10 complimentary interview credits activated for your counseling desk",
      "Benchmark 5 real students across our 4-pillar spoken readiness rubric",
      "Includes English, Urdu, Hindi, Bengali, Nepali-friendly & Arabic support",
    ],
    ctaLabel: "Request 10 Free Pilot Credits",
    ctaHref: "/contact",
    noFollow: false,
    featured: false,
  },
  {
    badge: "Most Popular • Zero Upfront Cost",
    title: "20% Partner Revenue Share + Student Coupon",
    priceLabel: "20% Commission",
    priceSub: "Plus custom [AGENCY]10 (10% OFF) student code",
    description:
      "Recommend VisaPrepAI to students who want unlimited evening practice at home. Your students save 10% on $5 and $15 packs, and your consultancy earns 20% on every purchase.",
    bullets: [
      "Custom co-branded promo code (e.g., LAHOREEDU10 / HYDGLOBAL10 for 10% OFF)",
      "20% default partner commission tracked in real time inside /affiliate",
      "Zero billing overhead—students purchase their own $5 or $15 packs directly",
    ],
    ctaLabel: "Join 20% Partner Portal",
    ctaHref: "/affiliate",
    noFollow: false,
    featured: true,
  },
  {
    badge: "High-Volume Counseling Floors",
    title: "Business & Institutions Seat",
    priceLabel: "$199 / month",
    priceSub: "+250 interview credits / month included",
    description:
      "Run supervised in-office mock interview labs across multiple counseling branches during peak Fall and Spring embassy seasons.",
    bullets: [
      "250 monthly live AI voice mock interview credits (~$0.80 per session)",
      "Standardize readiness across US F-1, UK Pre-CAS, Australia GS & Schengen",
      "Eliminate senior-counselor bottlenecks during peak CAS & I-20 weeks",
    ],
    ctaLabel: "View $199/mo Business Plan",
    ctaHref: "/pricing",
    noFollow: false,
    featured: false,
  },
];

const FOUR_PILLARS_FOR_COUNSELORS = [
  {
    title: "1. Clarity & Window Pacing",
    detail:
      "Flags 60-second memorized monologues and trains students to deliver crisp, authentic 2-to-3 sentence answers in 15–20 seconds.",
  },
  {
    title: "2. Form & SOP Consistency",
    detail:
      "Catches spoken contradictions against Form I-20, DS-160, UK CAS modules, Australia Genuine Student (GS) statements, and study gaps.",
  },
  {
    title: "3. Home-Country Return Ties",
    detail:
      "Evaluates whether post-study career plans and home-country ROI sound concrete and credible rather than vague settlement hopes.",
  },
  {
    title: "4. Financial Credibility",
    detail:
      "Stress-tests command of exact tuition, merit scholarships, sanctioned education loans (Credila, SBI, Prodigy, MPOWER), and parental FBR/ITR income.",
  },
];

const CONSULTANT_FAQS = [
  {
    q: "How do we claim the 10 Complimentary B2B Pilot Credits (5 students × 2 credits)?",
    a: "Visit our Contact page (/contact) with your consultancy name, city (e.g., Lahore, Islamabad, Karachi, Hyderabad, Mumbai, Delhi, Dhaka, Kathmandu, or Dubai), website or social page, and monthly student volume. Our partnerships desk verifies active agencies and provisions 10 complimentary pilot credits so you can test 5 students across 2 live mock sessions each.",
  },
  {
    q: "How does the 20% Partner Revenue Share and custom [AGENCY]10 coupon work?",
    a: "Once registered in the VisaPrepAI Affiliate & Partner Portal (/affiliate), you receive a referral link and can request a custom [AGENCY]10 student discount code (giving your applicants 10% OFF $5, $15, and $39 credit packs or Starter $19/mo & Pro $49/mo plans) while crediting 20% commission to your partner balance.",
  },
  {
    q: "What is included in the $199/month Business & Institutions plan?",
    a: "The $199/month Business & Institutions tier allocates +250 live AI voice interview credits per month—ideal for study-abroad branches, IELTS/PTE coaching centers, and university placement offices running structured pre-departure interview bootcamps.",
  },
  {
    q: "Which destination countries and visa categories can our students practice?",
    a: "VisaPrepAI includes dedicated tracks for US F-1 Student, US B1/B2 Visitor (including Urdu and Hindi voice modes for accompanying parents!), US J-1 & H-1B, UK Student Pre-CAS Credibility, Australia Subclass 500 Genuine Student (GS), Canada Study Permit & TRV, and Schengen visas.",
  },
  {
    q: "Does VisaPrepAI ask our students for passport numbers, SEVIS IDs, or bank statements?",
    a: "Never. VisaPrepAI is privacy-first by architecture. Students and counselors select only high-level profile tags (degree level, funding type, sponsor occupation) so confidential student documents never leave your consultancy.",
  },
  {
    q: "Does VisaPrepAI replace our human visa counselors or guarantee visa approvals?",
    a: "No. VisaPrepAI automates repetitive initial spoken drills so your senior counselors spend their valuable 1-on-1 time solving genuine profile nuances rather than hearing basic definitions 40 times a day. VisaPrepAI is an independent educational tool and never guarantees government visa outcomes.",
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
      name: "For Visa & Study-Abroad Consultants",
      item: `${SITE_URL}/for-consultants`,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CONSULTANT_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "VisaPrepAI B2B Partner Platform for Study-Abroad & Visa Consultants",
  description:
    "AI voice visa mock interview software and 20% partner revenue-share program for education consultancies and visa advisories across Pakistan, India, Bangladesh, Nepal, and the UAE.",
  serviceType: "B2B AI Visa Interview Readiness Platform",
  url: `${SITE_URL}/for-consultants`,
  provider: {
    "@type": "Organization",
    name: "VisaPrepAI",
    url: SITE_URL,
  },
  areaServed: ["PK", "IN", "BD", "NP", "AE", "Worldwide"],
};

export default function ForConsultantsPage() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }}
      />

      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-24 pb-14 sm:pt-28 sm:pb-20">
          <HeroBackgroundBackdrop />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2563EB] hover:underline">
                Home
              </Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">For Consultants &amp; Agencies</span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
                  <Building2 className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>B2B Study-Abroad &amp; Visa Consultancy Partnerships • PK • IN • BD • NP • UAE</span>
                </div>

                <h1 className="mt-4 text-3xl font-extrabold leading-[1.14] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.9rem]">
                  Scale Student Visa Interview Readiness Without Burning Out Your Senior Counselors
                </h1>

                <p className="mt-4 max-w-2xl text-[15.5px] leading-7 text-[#475569] sm:text-[17px]">
                  Every peak intake, counseling teams spend hundreds of hours repeating basic US
                  F-1, UK Pre-CAS, Australia Genuine Student (GS), and Canada mock questions. Give
                  every student 24/7 adaptive AI voice roleplay with objective{" "}
                  <strong>4-pillar readiness scorecards</strong>—while earning{" "}
                  <strong>20% partner revenue share</strong> or running in-house labs on our{" "}
                  <strong>$199/month (+250 credits/mo)</strong> Business plan.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Claim 10 Free B2B Pilot Credits</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/affiliate"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
                  >
                    <Handshake className="h-4 w-4 text-[#0D9488]" />
                    <span>Explore 20% Partner Program</span>
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-[#0F172A]">
                  {[
                    "10 Free Pilot Credits (5 Students × 2 Credits)",
                    "20% Partner Revenue Share + [AGENCY]10 Coupon",
                    "$199/mo Business Plan (+250 Credits/mo)",
                    "US F-1 • UK Pre-CAS • Australia GS • B1/B2 Parents",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 shadow-2xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-[#071D45] p-3.5 text-white shadow-[0_24px_60px_-18px_rgba(7,29,69,0.45)]">
                  <div className="overflow-hidden rounded-[18px] border border-white/15 bg-white">
                    <img
                      src="/media/screenshots/visaprep-report.webp"
                      alt="VisaPrepAI 4-pillar student readiness scorecard used by study-abroad counselors"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3.5 rounded-[18px] border border-white/15 bg-white/8 p-4">
                    <div className="flex items-center justify-between text-xs font-bold text-sky-300">
                      <span>Counselor Pre-Embassy Audit</span>
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] text-emerald-300">
                        4-Pillar Transcript Ready
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-100">
                      Review a student&apos;s exact spoken transcript, I-20 / CAS financial precision,
                      and 214(b) return framing in 90 seconds—instead of conducting five separate
                      30-minute manual mock calls per student.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three Partnership Models */}
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Award className="h-4 w-4" />
                <span>Flexible Agency Models</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Three Ways Consultancies Partner With VisaPrepAI
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Start with a zero-risk 5-student pilot, monetize student referrals at 20% revenue
                share, or provision a central 250-credit monthly agency workspace.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {AGENCY_MODELS.map((model) => (
                <article
                  key={model.title}
                  className={`flex flex-col justify-between rounded-3xl border p-7 shadow-2xs ${
                    model.featured
                      ? "border-[#2563EB] bg-white ring-2 ring-[#2563EB]/15"
                      : "border-[#E2E8F0] bg-white"
                  }`}
                >
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                        model.featured
                          ? "bg-[#EFF6FF] text-[#1D4ED8]"
                          : "bg-[#F0FDFA] text-[#0F766E]"
                      }`}
                    >
                      {model.badge}
                    </span>
                    <h3 className="mt-4 text-xl font-extrabold text-[#0F172A]">{model.title}</h3>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold text-[#0F172A]">
                        {model.priceLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#0D9488]">{model.priceSub}</p>
                    <p className="mt-4 text-sm leading-6 text-[#475569]">{model.description}</p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-5 text-xs leading-5 text-[#0F172A]">
                      {model.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <Link
                      href={model.ctaHref}
                      rel={model.noFollow ? "nofollow" : undefined}
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${
                        model.featured
                          ? "bg-[#2563EB] text-white shadow-md hover:bg-[#1D4ED8]"
                          : "border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] hover:border-[#2563EB] hover:bg-white"
                      }`}
                    >
                      <span>{model.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Counselor Workflow & 4-Pillar Student Readiness Audit */}
        <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                  <Clock className="h-4 w-4" />
                  <span>Save 70%+ Counselor Mock Hours</span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                  Why Leading Regional Agencies Embed VisaPrepAI Before Final Counseling
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#475569]">
                  Across Lahore, Islamabad, Karachi, Hyderabad, Mumbai, Delhi NCR, Dhaka,
                  Kathmandu, and Dubai, students often memorize identical coaching-sheet answers that
                  trigger UKVI Pre-CAS holds or US Section 214(b) refusals.
                </p>
                <div className="mt-6 space-y-3 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-xs leading-6 text-[#334155]">
                  <div className="flex items-start gap-2.5">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>
                      <strong>Eliminate Script Cloning:</strong> Adaptive AI follow-ups force each
                      student to articulate their own course modules, loan numbers, and career plan.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                    <span>
                      <strong>Support Parents Too:</strong> Accompanying B1/B2 graduation parents can
                      rehearse in <strong>Urdu, Hindi, Punjabi, Bengali, or Arabic</strong>.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>
                      <strong>Zero Student PII Risk:</strong> Students never upload passports, CAS
                      PDFs, or bank statements into third-party storage.
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {FOUR_PILLARS_FOR_COUNSELORS.map((pillar) => (
                  <article
                    key={pillar.title}
                    className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition hover:border-[#2563EB]/35 hover:bg-white"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                      <BarChart3 className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-[#0F172A]">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">{pillar.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Multi-Country Coverage Banner */}
        <section className="border-b border-[#E2E8F0] bg-[#071D45] py-14 text-white sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-sky-200">
                  Ready for Every Intake Cohort
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Launch Your 10-Credit Agency Pilot or 20% Partner Account Today
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
                  Request your <strong>10 complimentary B2B pilot credits (5 students × 2 credits)</strong>{" "}
                  through our partnership team, or activate your instant <strong>20% referral link &amp;
                  custom [AGENCY]10 coupon</strong> right now.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-[#0F172A] transition hover:bg-sky-50"
                >
                  <span>Request 10 Free Pilot Credits</span>
                  <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                </Link>
                <Link
                  href="/affiliate/register"
                  rel="nofollow"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Create Instant 20% Partner Account
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <LandingFaqSection
          config={{
            eyebrow: "Consultancy Partner FAQs",
            heading: "B2B Pilot Credits, 20% Revenue Share & Agency Plan FAQs",
            subtitle:
              "Everything education agencies, IELTS centers, and visa consultants need to know before onboarding.",
            items: CONSULTANT_FAQS,
          }}
        />

        {/* Related Destination Tracks & Compliance Notice */}
        <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                <Compass className="h-4 w-4 text-[#2563EB]" />
                <span>Inspect the Student Simulators Your Cohorts Will Use</span>
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Link
                  href="/f1-visa"
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#0F172A]">US F-1 Student Track</div>
                  <p className="mt-1 text-xs text-[#64748B]">Form I-20 math, loans &amp; 214(b) ties</p>
                </Link>
                <Link
                  href="/visa-interview/uk"
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#0F172A]">UK Pre-CAS Credibility</div>
                  <p className="mt-1 text-xs text-[#64748B]">Module recall, UKVI finances &amp; ROI</p>
                </Link>
                <Link
                  href="/visa-interview/australia"
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#0F172A]">Australia Subclass 500 GS</div>
                  <p className="mt-1 text-xs text-[#64748B]">Genuine Student phone verification prep</p>
                </Link>
                <Link
                  href="/visa-interview/canada"
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#0F172A]">Canada Study &amp; TRV</div>
                  <p className="mt-1 text-xs text-[#64748B]">Study Permit &amp; CBSA arrival readiness</p>
                </Link>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-xs leading-6 text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong>Independent Platform &amp; Partner Compliance Notice:</strong> VisaPrepAI is
                an independent educational communication simulator unaffiliated with any government
                embassy, consulate, or immigration authority. Partner consultancies must never
                represent VisaPrepAI practice scores as guaranteed visa approvals.
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
