import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileCheck2,
  MessageSquare,
} from "lucide-react";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "University & Scholarship Interview Prep",
  description:
    "Prepare for university admissions, scholarship panels, student credibility interviews, and graduate thesis defenses with AI voice coaching.",
  path: "/academic-interview",
  image: "/hero/practice-f1-student.jpg",
  imageAlt: "Graduate student preparing university admissions and scholarship panel answers online",
});

const ACADEMIC_TOPICS = [
  {
    title: "University Admissions Interviews",
    desc: "Explain academic interests, coursework choices, faculty fit, and extracurricular leadership clearly.",
    href: "/dashboard/start?category=academic",
  },
  {
    title: "Scholarship & Fellowship Panels",
    desc: "Articulate measurable research impact, financial stewardship, and home-country contribution plans.",
    href: "/dashboard/start?category=academic",
  },
  {
    title: "Student Visa Credibility (F-1 & UK Route)",
    desc: "Connect your academic program directly to university rationale, tuition funding, and post-study career goals.",
    href: "/f1-visa",
  },
  {
    title: "Graduate & Thesis Defense Q&A",
    desc: "Defend research methodology, literature gaps, and practical limitations under polite academic probing.",
    href: "/dashboard/start?category=academic",
  },
];

const SAMPLE_QUESTIONS = [
  "Why does this specific department curriculum fit your research or professional objectives better than local programs?",
  "Tell us about an independent academic project or thesis where initial assumptions turned out wrong.",
  "If awarded this scholarship or admission, what skills do you aim to bring back to your field within five years?",
  "How do your quantitative or analytical courses prepare you for the workload of this degree?",
];

const ANSWER_COMPARISONS = [
  {
    topic: "Research & Program Rationale",
    question:
      "Why does this specific department curriculum fit your research or professional objectives?",
    weakExample:
      "Your university has a very strong global ranking and great campus facilities, so graduating from here will help me get a better job in my field.",
    strongApproach:
      "My undergraduate capstone examined low-cost water filtration sensors, and your department's Environmental Systems track pairs field instrumentation with applied hydrology modeling. Taking the Environmental Sensing Lab directly bridges the modeling gap I encountered during my thesis.",
  },
  {
    topic: "Leadership & Societal Impact",
    question:
      "Tell us about a leadership initiative where your actions created lasting value in your academic or local community.",
    weakExample:
      "I was part of a student committee where we organized several workshops and everyone said the sessions were helpful.",
    strongApproach:
      "When first-year students struggled with introductory statistics, I coordinated with two faculty advisors to launch weekly peer problem-solving clinics. I drafted the diagnostic problem sets and trained senior tutors so the department could continue running the clinics after my graduation.",
  },
];

const RUBRIC_DIMENSIONS = [
  {
    name: "Research & Intellectual Curiosity",
    weightNote: "Core Signal",
    focus:
      "Demonstrates genuine inquiry into methodology, unanswered questions, and lessons learned from prior projects or coursework.",
  },
  {
    name: "Course & Faculty Fit",
    weightNote: "Program Match",
    focus:
      "Connects specific curriculum modules, labs, or faculty research themes directly to your academic background and post-study goals.",
  },
  {
    name: "Leadership & Societal Impact",
    weightNote: "Stewardship",
    focus:
      "Uses concrete first-person examples showing initiative, collaboration, and durable benefit to a campus, workplace, or community.",
  },
  {
    name: "Calm Analytical Defense",
    weightNote: "Composure",
    focus:
      "Handles challenging follow-ups on methodology limits, grading dips, or funding logic without defensiveness or vague filler.",
  },
];

const FAQS = [
  {
    q: "How is an academic panel simulation different from a visa interview?",
    a: "Academic panels ask deeper questions about intellectual curiosity, coursework projects, research interests, and leadership impact rather than travel itinerary or short-term border screening.",
  },
  {
    q: "Can graduate and PhD applicants practice thesis defenses here?",
    a: "Yes. Choose Academic & University Panels or paste your abstract into the Custom Interview Builder for tailored methodology follow-ups.",
  },
  {
    q: "Should I practice both admissions and F-1 student visa tracks?",
    a: "Yes, especially if you already hold an admission letter (I-20 or CAS) and now want to rehearse crisp visa officer answers alongside scholarship interviews.",
  },
];

export default function AcademicInterviewPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Academic Interviews",
        item: `${SITE_URL}/academic-interview`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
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
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <PageHeroBanner
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Academic Interviews" }]}
          badge="University & Scholarship Panel Prep"
          title="Academic, Scholarship & Student Panel Interviews"
          description="Rehearse admissions committee conversations, graduate faculty interviews, scholarship defense panels, and student visa credibility sessions with structured follow-ups tailored to your degree plan."
          primaryCta={{
            label: "Start Academic Practice",
            href: "/dashboard/start?category=academic",
          }}
          secondaryCta={{ label: "Watch Sample Demo", href: "/demo" }}
          imageSrc="/hero/practice-f1-student.jpg"
          imageAlt="Graduate student preparing university admissions and scholarship panel answers online"
          imageBadge="Admissions & Fellowship Panels"
          highlights={["Undergraduate & Grad", "Scholarships", "Thesis Methodology"]}
        />

        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {ACADEMIC_TOPICS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] p-7 transition hover:border-[#2563EB]/35 hover:shadow-sm"
              >
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
                </div>
                <Link
                  href={item.href}
                  rel={item.href.startsWith("/dashboard") ? "nofollow" : undefined}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  Start Academic Practice <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <section className="mt-12">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0F172A]">
              <FileCheck2 className="h-5 w-5 text-[#2563EB]" />
              Common Academic &amp; Scholarship Panel Questions
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {SAMPLE_QUESTIONS.map((q) => (
                <div
                  key={q}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>&ldquo;{q}&rdquo;</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <MessageSquare className="h-3.5 w-3.5" />
                Spoken Answer Comparison
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
                Admissions &amp; Scholarship Prompts: Weak vs. Strong Answers
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Compare generic, unfocused replies with concise spoken examples grounded in real
                coursework, faculty fit, and personal leadership ownership.
              </p>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {ANSWER_COMPARISONS.map((item) => (
                <article
                  key={item.topic}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xs"
                >
                  <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {item.topic}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0F172A]">
                      &ldquo;{item.question}&rdquo;
                    </h3>
                  </div>

                  <div className="flex flex-1 flex-col divide-y divide-[#E2E8F0]">
                    <div className="p-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                        <AlertTriangle className="h-3 w-3" />
                        Weak Spoken Response
                      </div>
                      <p className="mt-2.5 text-sm leading-6 text-slate-600">
                        &ldquo;{item.weakExample}&rdquo;
                      </p>
                    </div>

                    <div className="flex-1 bg-[#F0FDFA]/40 p-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0D9488]">
                        <CheckCircle2 className="h-3 w-3" />
                        Strong Spoken Response
                      </div>
                      <p className="mt-2.5 text-sm leading-6 text-[#0F172A]">
                        &ldquo;{item.strongApproach}&rdquo;
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <BarChart3 className="h-3.5 w-3.5" />
                Evaluation Rubric Dimensions
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
                How Academic &amp; Scholarship Panels Score Your Readiness
              </h2>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {RUBRIC_DIMENSIONS.map((dim) => (
                <div
                  key={dim.name}
                  className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <span className="w-fit rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                    {dim.weightNote}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0F172A]">{dim.name}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-600">{dim.focus}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-12 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8">
            <h2 className="text-xl font-bold text-[#0F172A]">Evaluated Academic Readiness Signals</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "Program & university rationale specificity",
                "Funding & sponsorship transparency",
                "Concise methodology & subject explanation",
                "Clear post-graduation academic or career goals",
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-6">
            <div>
              <div className="text-sm font-bold text-[#0F172A]">
                Preparing for university admissions or scholarship panels?
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Explore full answer structures, faculty fit checklists, and funding articulation tips.
              </p>
            </div>
            <Link
              href="/blog/university-admissions-scholarship-interview-guide"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Read University Admissions Guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <section className="mt-12 space-y-4">
            <h2 className="text-xl font-bold text-[#0F172A]">Frequently Asked Questions</h2>
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-[#E2E8F0] p-6">
                <h3 className="font-semibold text-[#0F172A]">{f.q}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{f.a}</p>
              </div>
            ))}
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
