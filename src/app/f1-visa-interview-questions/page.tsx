import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  DollarSign,
  GraduationCap,
  Home,
  MessageSquare,
  Mic,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "25 US F-1 Student Visa Interview Questions & AI Scoring Rubric | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Master the top 25 US F-1 student visa interview questions by category, study weak vs. strong answer anatomy, and review the VisaPrepAI 4-pillar F-1 rubric.",
  path: "/f1-visa-interview-questions",
  image: "/hero/practice-f1-student.jpg",
  imageAlt: "25 US F-1 Student Visa Interview Questions and AI Scoring Rubric guide",
  type: "article",
  publishedTime: "2026-12-15T00:00:00Z",
  modifiedTime: "2026-12-15T00:00:00Z",
});

interface ConsularPillar {
  title: string;
  subtitle: string;
  icon: "academic" | "finance" | "ties";
  summary: string;
  checkpoints: string[];
}

interface QuestionCategory {
  id: string;
  categoryNumber: string;
  title: string;
  subtitle: string;
  questions: {
    num: number;
    question: string;
    officerIntent: string;
    coachingCue: string;
  }[];
}

interface AnatomyComparison {
  topic: string;
  prompt: string;
  weakAnswer: string;
  weakFlaws: string[];
  strongAnswer: string;
  strongReasons: string[];
}

interface RubricCriterion {
  name: string;
  weight: string;
  highScoreCriteria: string;
  redFlags: string;
}

const CONSULAR_PILLARS: ConsularPillar[] = [
  {
    title: "1. Academic & University Fit",
    subtitle: "Genuine Student Intent",
    icon: "academic",
    summary:
      "Consular officers quickly test whether you actually selected your program for educational value rather than as a pretext to enter the U.S. labor market.",
    checkpoints: [
      "Logical link between prior degree/work and your chosen U.S. major",
      "Specific knowledge of 2–3 core courses, research labs, or capstone focus",
      "Rational explanation for your university shortlist and admits received",
    ],
  },
  {
    title: "2. Sponsor & Form I-20 Finances",
    subtitle: "Credible Funding Math",
    icon: "finance",
    summary:
      "You must clearly explain how first-year Form I-20 tuition and living costs are funded without hesitation, vague 'rich family' claims, or unverified third-party promises.",
    checkpoints: [
      "Exact Form I-20 first-year cost, scholarship, or graduate assistantship figure",
      "Sponsor's real occupation, annual income, and liquid savings balance",
      "Sanctioned education loan terms and realistic repayment capacity",
    ],
  },
  {
    title: "3. Section 214(b) Home-Country Ties",
    subtitle: "Temporary Non-Immigrant Intent",
    icon: "ties",
    summary:
      "Under INA Section 214(b), every F-1 applicant is presumed an intending immigrant until proven otherwise. Your post-graduation career story must point firmly home.",
    checkpoints: [
      "Concrete target employers, industries, or family business plans back home",
      "Clear financial ROI showing why a U.S. degree pays off in your local market",
      "Family, property, or professional anchors pulling you home after study",
    ],
  },
];

const QUESTION_CATEGORIES: QuestionCategory[] = [
  {
    id: "study-plans",
    categoryNumber: "Category 1",
    title: "Study Plans & University Choice",
    subtitle: "Q1 – Q5: Testing whether you researched your program beyond brand rankings.",
    questions: [
      {
        num: 1,
        question: "Why are you going to the United States to study instead of your home country?",
        officerIntent: "Checks educational rationale rather than generic 'America is better' statements.",
        coachingCue:
          "Compare specific curriculum depth, lab instrumentation, or interdisciplinary electives available in the U.S. program that are missing locally.",
      },
      {
        num: 2,
        question: "Why did you choose this particular university?",
        officerIntent: "Detects whether an agent picked the school or you personally vetted the syllabus.",
        coachingCue:
          "Name two concrete academic differentiators (e.g., a concentration track, applied capstone, faculty lab, or merit scholarship offer).",
      },
      {
        num: 3,
        question: "How many universities did you apply to, and which ones admitted you?",
        officerIntent: "Assesses admissions selectivity and genuine academic planning.",
        coachingCue:
          "List the exact number applied and admitted calmly, then explain in one sentence why your chosen I-20 school offered the best curriculum-to-cost fit.",
      },
      {
        num: 4,
        question: "Can you name two or three core courses you will take in your first year?",
        officerIntent: "Quickly filters applicants who have never opened their department's course catalog.",
        coachingCue:
          "State 2–3 real course titles from your degree plan and tie one of them directly to the skills needed for your post-graduation role.",
      },
      {
        num: 5,
        question: "Why did you select this major rather than continuing your previous field?",
        officerIntent: "Tests major switches (e.g., Mechanical Engineering to Data Analytics or MBA).",
        coachingCue:
          "Bridge the switch through concrete work experience or undergraduate electives—showing evolution rather than an abrupt escape route.",
      },
    ],
  },
  {
    id: "academic-background",
    categoryNumber: "Category 2",
    title: "Academic Background, Scores & Gaps",
    subtitle: "Q6 – Q10: Verifying readiness, English fluency, and timeline consistency.",
    questions: [
      {
        num: 6,
        question: "What was your undergraduate GPA or percentage, and what did you specialize in?",
        officerIntent: "Confirms basic academic preparedness and truthfulness against transcripts.",
        coachingCue:
          "Give your exact GPA/grade scale and highlight a relevant capstone, thesis, or quantitative coursework without making excuses.",
      },
      {
        num: 7,
        question: "What have you been doing since graduating from your last degree?",
        officerIntent: "Investigates unexplained employment or study gaps listed on your DS-160.",
        coachingCue:
          "Account for the full timeline cleanly (full-time job title, certifications, family business operations, or admissions/GRE test prep).",
      },
      {
        num: 8,
        question: "What were your IELTS, TOEFL, Duolingo, or GRE/GMAT scores?",
        officerIntent: "Tests English comfort and validates language waivers or test preparation.",
        coachingCue:
          "State exact overall scores succinctly; if waived due to English-medium instruction, explain that politely in one short sentence.",
      },
      {
        num: 9,
        question: "How does your current job experience connect to this Master's or Bachelor's degree?",
        officerIntent: "Looks for upward career progression justifying the tuition investment.",
        coachingCue:
          "Describe a concrete technical or management bottleneck you faced at work that this graduate program directly resolves.",
      },
      {
        num: 10,
        question: "Why are you pursuing a second Master's degree or switching down from a higher credential?",
        officerIntent: "High-scrutiny check for visa-extension patterns.",
        coachingCue:
          "Show clear specialization contrast (e.g., technical cybersecurity Master's after a general business degree) tied to an employer requirement at home.",
      },
    ],
  },
  {
    id: "finances-i20",
    categoryNumber: "Category 3",
    title: "Finances, Form I-20 & Sponsorship",
    subtitle: "Q11 – Q15: Probing exact Form I-20 numbers and sponsor affordability.",
    questions: [
      {
        num: 11,
        question: "What is the total annual cost on your Form I-20, and how are you paying for it?",
        officerIntent: "Checks whether you actually know the numbers on your own immigration document.",
        coachingCue:
          "State exact first-year I-20 total, subtract any merit scholarship/assistantship, and specify the exact net funding source.",
      },
      {
        num: 12,
        question: "Who is sponsoring your education, and what do they do for a living?",
        officerIntent: "Tests sponsor credibility, relationship closeness, and income sustainability.",
        coachingCue:
          "Name your sponsor (typically parents or self), their exact job title or business name, and their annual income in clear USD or local terms.",
      },
      {
        num: 13,
        question: "How much liquid savings does your sponsor have, and how will they support your second year?",
        officerIntent: "Confirms the family isn't draining every last rupee/dollar for year one alone.",
        coachingCue:
          "Pair existing liquid bank savings with ongoing annual sponsor income, proving year-two expenses are comfortably sustainable.",
      },
      {
        num: 14,
        question: "Did you take an education loan? Which bank approved it and what are the terms?",
        officerIntent: "Checks loan authenticity (especially for Indian and Pakistani STEM applicants).",
        coachingCue:
          "Name the lender, sanctioned amount, whether collateral or unsecured, and your realistic repayment timeline from future earnings.",
      },
      {
        num: 15,
        question: "Do you plan to work part-time on campus to pay your tuition?",
        officerIntent: "Traps applicants who rely on unauthorized or hypothetical wages to fund I-20 expenses.",
        coachingCue:
          "Confirm clearly that your tuition and living costs are 100% covered by your sponsor/loan/scholarship without depending on part-time work.",
      },
    ],
  },
  {
    id: "home-ties",
    categoryNumber: "Category 4",
    title: "Home-Country Ties & Post-Graduation Plans",
    subtitle: "Q16 – Q20: Core Section 214(b) evaluation of your return trajectory.",
    questions: [
      {
        num: 16,
        question: "What are your career plans immediately after completing your degree?",
        officerIntent: "Directly tests Section 214(b) non-immigrant intent.",
        coachingCue:
          "Name specific target roles, sectors, and companies in your home country—and explain how U.S. training gives you a competitive edge there.",
      },
      {
        num: 17,
        question: "If you spend $80,000+ on a U.S. degree, how will you recover that investment in your home country?",
        officerIntent: "Stress-tests economic logic behind expensive tuition.",
        coachingCue:
          "Cite realistic senior compensation bands in multinational firms, local tech/consulting hubs, or expansion revenue in your family business.",
      },
      {
        num: 18,
        question: "Do you intend to apply for OPT or settle in the United States after graduating?",
        officerIntent: "Tests whether you understand F-1 is strictly a non-immigrant educational visa.",
        coachingCue:
          "Focus firmly on completing your degree and returning home for long-term career growth; never frame H-1B/green card settlement as your objective.",
      },
      {
        num: 19,
        question: "What ties ensure you will return home once your studies finish?",
        officerIntent: "Looks for concrete family, career, and asset anchors.",
        coachingCue:
          "Summarize immediate family responsibilities, prospective employer interest or leave-of-absence support, and long-term roots back home.",
      },
      {
        num: 20,
        question: "Where will you live during your first semester in the U.S.?",
        officerIntent: "Confirms practical planning and checks whether you're secretly moving in permanently with extended relatives.",
        coachingCue:
          "Reference on-campus graduate housing or researched off-campus student apartments near your university campus.",
      },
    ],
  },
  {
    id: "tough-followups",
    categoryNumber: "Category 5",
    title: "Tough Follow-Ups, US Relatives & 214(b) Refusal Recovery",
    subtitle: "Q21 – Q25: Rapid pressure probes that separate prepared candidates from scripted ones.",
    questions: [
      {
        num: 21,
        question: "Do you have any relatives or friends currently living in the United States?",
        officerIntent: "Cross-checks DS-160 disclosures and assesses pull factors in the U.S.",
        coachingCue:
          "Answer 100% truthfully matching your DS-160, state their city/relationship briefly, and clarify they are not funding or hosting your studies.",
      },
      {
        num: 22,
        question: "You were refused an F-1 (or B1/B2) visa previously under Section 214(b). What has changed since then?",
        officerIntent: "Evaluates whether you fixed the underlying weakness or merely rebooked an interview.",
        coachingCue:
          "Point to concrete, verifiable changes: stronger university fit/scholarship, updated financial liquidity, additional work experience, or clearer home-ties articulation.",
      },
      {
        num: 23,
        question: "Is your university in a safe area, or why did you pick a less-known regional school?",
        officerIntent: "Probes whether an admissions consultant steered you toward a non-competitive institution.",
        coachingCue:
          "Focus on specialized faculty, accreditation, lower living costs, or direct financial aid that made that school the smartest academic value.",
      },
      {
        num: 24,
        question: "Your brother or sister already lives in the U.S. Why won't you stay with them permanently too?",
        officerIntent: "Tests independent intent when immediate siblings are in the United States.",
        coachingCue:
          "Differentiate your career goals and obligations clearly—highlighting parents at home, local industry growth, or specific job prospects waiting for you.",
      },
      {
        num: 25,
        question: "In one final sentence, why should I issue your F-1 student visa today?",
        officerIntent: "Tests poise, confidence, and concise synthesis under sudden closing pressure.",
        coachingCue:
          "Deliver a calm 2-sentence summary pairing your exact degree objective, verified I-20 funding, and concrete career return plan home.",
      },
    ],
  },
];

const ANATOMY_COMPARISONS: AnatomyComparison[] = [
  {
    topic: "Study Plan & University Choice",
    prompt: "\"Why did you pick Northeastern University's MS in Data Architecture over the other schools you applied to?\"",
    weakAnswer:
      "\"Northeastern is a top university in Boston with great rankings, amazing professors, and huge opportunities in the United States for data science students.\"",
    weakFlaws: [
      "Zero specific curriculum or course names mentioned",
      "Sounds memorized from generic internet scripts",
      "Mentions 'opportunities in the US' without home career context",
    ],
    strongAnswer:
      "\"I applied to four universities and received three admits. I chose Northeastern because its Data Architecture curriculum focuses heavily on cloud data pipelines and distributed databases—skills I need to scale analytics systems when I return to my telecom employer in Islamabad.\"",
    strongReasons: [
      "Direct shortlist transparency (4 applied, 3 admits)",
      "Names concrete curriculum focus ('cloud data pipelines & distributed databases')",
      "Connects degree directly to a realistic home-country career outcome",
    ],
  },
  {
    topic: "Form I-20 Funding & Sponsor Clarity",
    prompt: "\"Your Form I-20 lists $49,200 for the first year. Who is paying for this?\"",
    weakAnswer:
      "\"My dad is paying everything. We have plenty of savings and fixed deposits in our bank, and I also got a small scholarship from the college.\"",
    weakFlaws: [
      "Omits exact scholarship amount and net cost",
      "Fails to name the sponsor's occupation or annual income",
      "Uses vague filler phrases ('plenty of savings')",
    ],
    strongAnswer:
      "\"I received an $8,000 merit scholarship, bringing my net first-year Form I-20 cost to $41,200. My father is sponsoring me from $68,000 in liquid family savings alongside his $88,000 annual salary as Regional Finance Director at Crescent Logistics, backed by a $30,000 sanctioned education loan.\"",
    strongReasons: [
      "Instant command of I-20 math ($49,200 - $8,000 = $41,200 net)",
      "States sponsor occupation, annual income, liquid savings, and loan clearly",
      "Answers completely in two confident, verifiable sentences",
    ],
  },
];

const RUBRIC_CRITERIA: RubricCriterion[] = [
  {
    name: "Academic Coherence & Program Fit",
    weight: "25% Weight",
    highScoreCriteria:
      "Clearly links prior degree/work experience to 2+ concrete syllabus courses, articulates rational university comparison, and explains any gap smoothly.",
    redFlags:
      "Generic praise ('good ranking / great campus'), blanking on core subjects, or unexplained multi-year gaps.",
  },
  {
    name: "Financial Precision (Form I-20 Math)",
    weight: "25% Weight",
    highScoreCriteria:
      "States exact I-20 total, scholarships, loan sanction, sponsor job/income, and liquid savings without contradictions or hesitation.",
    redFlags:
      "Conflicting numbers, counting hypothetical on-campus part-time work toward tuition, or vague 'my uncle will pay' answers.",
  },
  {
    name: "Section 214(b) Home-Country Ties",
    weight: "30% Weight",
    highScoreCriteria:
      "Articulates concrete target roles, industries, ROI rationale, and family anchors in your home country after graduation.",
    redFlags:
      "Stating plans to settle via OPT/H-1B, unable to explain local career ROI, or inconsistent U.S. relative disclosures.",
  },
  {
    name: "Spoken Clarity & Non-Scripted Delivery",
    weight: "20% Weight",
    highScoreCriteria:
      "Concise 2-to-3 sentence answers (12–22 seconds) delivered conversationally under unexpected follow-ups.",
    redFlags:
      "60-second robotic monologues, repeating memorized templates word-for-word, or defensiveness when interrupted.",
  },
];

const PILLAR_FAQS = [
  {
    q: "How many questions does a US consular officer ask in a real F-1 interview?",
    a: "Most F-1 interviews last 2 to 4 minutes and cover 4 to 7 rapid questions drawn from the 25 scenarios above—starting with your university and major, shifting to Form I-20 funding, and testing Section 214(b) home-country career intent.",
  },
  {
    q: "Should I memorize sample answers from this 25-question guide?",
    a: "No. Use the coaching cues to organize your real personal numbers, course names, and career logic—then practice speaking them out loud with VisaPrepAI's adaptive AI interviewer so your answers sound natural even when follow-up wording changes.",
  },
  {
    q: "How can I check my F-1 readiness score before embassy day?",
    a: "Create a free VisaPrepAI account, select the US F-1 Student Visa track, and complete a live spoken simulation to receive an instant 4-pillar readiness report scoring Academic Coherence, Financial Precision, Section 214(b) Ties, and Spoken Delivery.",
  },
];

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "25 US F-1 Student Visa Interview Questions & AI Scoring Rubric",
  description:
    "Categorized guide to the top 25 US F-1 student visa interview scenarios, weak vs. strong answer anatomy, and VisaPrepAI's 4-pillar scoring rubric.",
  image: [`${SITE_URL}/hero/practice-f1-student.jpg`],
  datePublished: "2026-12-15T00:00:00Z",
  dateModified: "2026-12-15T00:00:00Z",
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
  mainEntityOfPage: `${SITE_URL}/f1-visa-interview-questions`,
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "F-1 Visa Prep", item: `${SITE_URL}/f1-visa` },
    {
      "@type": "ListItem",
      position: 3,
      name: "25 F-1 Interview Questions",
      item: `${SITE_URL}/f1-visa-interview-questions`,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PILLAR_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

function PillarIcon({ kind }: { kind: ConsularPillar["icon"] }) {
  if (kind === "academic") return <GraduationCap className="h-5 w-5" />;
  if (kind === "finance") return <DollarSign className="h-5 w-5" />;
  return <Home className="h-5 w-5" />;
}

export default function F1VisaInterviewQuestionsPillarPage() {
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
        {/* Hero Header */}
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
              <Link href="/f1-visa" className="hover:text-[#2563EB] hover:underline">
                F-1 Student Visa
              </Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">25 F-1 Interview Questions</span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
                  <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
                  Complete US F-1 Pillar Guide &amp; Rubric
                </div>

                <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
                  25 US F-1 Student Visa Interview Questions &amp; AI Scoring Rubric
                </h1>

                <p className="mt-4 text-base leading-7 text-[#475569] sm:text-[17px]">
                  Everything U.S. embassy consular officers test in 2 to 4 minutes: study plans,
                  Form I-20 sponsorship math, and Section 214(b) home-country ties—paired with weak
                  vs. strong answer anatomy and our live AI scoring rubric.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Df1"
                    rel="nofollow"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.45)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <Mic className="h-4 w-4" />
                    Start F-1 AI Mock Interview
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/f1-visa"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
                  >
                    Explore F-1 Simulator Track
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-[#DBEAFE] bg-white/95 p-5 shadow-[0_18px_40px_-14px_rgba(37,99,235,0.16)] backdrop-blur-sm sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8]">
                    <Compass className="h-4 w-4 text-[#2563EB]" />
                    Inside This Guide
                  </div>
                  <nav aria-label="Guide sections" className="mt-3.5 space-y-2 text-sm">
                    <a
                      href="#what-officers-evaluate"
                      className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 font-semibold text-[#0F172A] transition hover:border-[#2563EB]/50 hover:bg-[#EFF6FF]"
                    >
                      <span>1. What US Consular Officers Evaluate</span>
                      <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                    </a>
                    <a
                      href="#top-25-questions"
                      className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 font-semibold text-[#0F172A] transition hover:border-[#2563EB]/50 hover:bg-[#EFF6FF]"
                    >
                      <span>2. Top 25 F-1 Scenario Questions (Q1–Q25)</span>
                      <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                    </a>
                    <a
                      href="#answer-anatomy-rubric"
                      className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 font-semibold text-[#0F172A] transition hover:border-[#2563EB]/50 hover:bg-[#EFF6FF]"
                    >
                      <span>3. Weak vs. Strong Anatomy &amp; AI Rubric</span>
                      <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                    </a>
                    <a
                      href="#start-f1-practice"
                      className="flex items-center justify-between rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2.5 font-bold text-[#1D4ED8] transition hover:bg-[#DBEAFE]"
                    >
                      <span>4. Launch F-1 AI Mock Interview Flow</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: What US Consular Officers Evaluate */}
        <section
          id="what-officers-evaluate"
          className="scroll-mt-24 border-b border-[#E2E8F0] bg-white py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <ClipboardCheck className="h-4 w-4" />
                Section 1 &bull; Consular Decision Framework
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                What US Consular Officers Evaluate in Every F-1 Interview
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Consular officers handle dozens of applicants each morning. Every question in a
                2-to-4 minute F-1 window maps directly to one of three verification pillars:
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {CONSULAR_PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-2xs transition hover:border-[#2563EB]/35 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                        <PillarIcon kind={pillar.icon} />
                      </span>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                          {pillar.subtitle}
                        </div>
                        <h3 className="text-base font-extrabold text-[#0F172A]">{pillar.title}</h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-[#475569]">{pillar.summary}</p>
                    <ul className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 text-xs leading-5 text-[#0F172A]">
                      {pillar.checkpoints.map((cp) => (
                        <li key={cp} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                          <span>{cp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: Top 25 F-1 Student Visa Scenario Questions by Category */}
        <section
          id="top-25-questions"
          className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <MessageSquare className="h-4 w-4" />
                Section 2 &bull; Complete Question Bank (Q1 – Q25)
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Top 25 F-1 Student Visa Scenario Questions by Category
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Prepare authentic, DS-160-consistent responses across all five consular question
                groups. Never memorize word-for-word scripts—use each coaching cue to frame your own
                facts in 2 to 3 crisp sentences.
              </p>
            </div>

            {/* Category Jump Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {QUESTION_CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  {cat.categoryNumber}: {cat.title}
                </a>
              ))}
            </div>

            <div className="mt-10 space-y-10">
              {QUESTION_CATEGORIES.map((cat) => (
                <section key={cat.id} id={cat.id} className="scroll-mt-24">
                  <div className="mb-4 flex flex-col gap-1 border-l-4 border-[#2563EB] pl-4">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                      {cat.categoryNumber}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[#64748B] sm:text-sm">{cat.subtitle}</p>
                  </div>

                  <div className="space-y-3.5">
                    {cat.questions.map((item) => (
                      <article
                        key={item.num}
                        className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs sm:p-6"
                      >
                        <div className="flex flex-wrap items-start gap-3">
                          <span className="inline-flex h-7 min-w-[44px] shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] px-2.5 text-xs font-extrabold text-[#1D4ED8]">
                            {`Q${item.num}`}
                          </span>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-base font-bold leading-snug text-[#0F172A]">
                              &ldquo;{item.question}&rdquo;
                            </h4>
                            <div className="mt-3 grid gap-3 sm:grid-cols-2">
                              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs leading-5 text-[#475569]">
                                <span className="font-bold text-[#0F172A]">Officer Intent: </span>
                                {item.officerIntent}
                              </div>
                              <div className="rounded-xl border border-[#A7F3D0]/70 bg-[#F0FDFA]/50 px-3.5 py-2.5 text-xs leading-5 text-[#0F172A]">
                                <span className="font-bold text-[#0D9488]">How to Answer: </span>
                                {item.coachingCue}
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Weak vs. Strong Answer Anatomy & AI Scoring Rubric */}
        <section
          id="answer-anatomy-rubric"
          className="scroll-mt-24 border-b border-[#E2E8F0] bg-white py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <BarChart3 className="h-4 w-4" />
                Section 3 &bull; Answer Anatomy &amp; Evaluation Rubric
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Weak vs. Strong Answer Anatomy &amp; AI Scoring Rubric
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                See why vague or memorized phrasing triggers follow-up skepticism—and how VisaPrepAI&apos;s
                four-pillar rubric scores your spoken mock interview.
              </p>
            </div>

            {/* Weak vs Strong Anatomy Cards */}
            <div className="mt-8 space-y-6">
              {ANATOMY_COMPARISONS.map((cmp) => (
                <article
                  key={cmp.topic}
                  className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xs"
                >
                  <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {cmp.topic}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0F172A]">{cmp.prompt}</h3>
                  </div>

                  <div className="grid divide-y divide-[#E2E8F0] md:grid-cols-2 md:divide-x md:divide-y-0">
                    <div className="p-5 sm:p-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                        <AlertTriangle className="h-3 w-3" />
                        Weak Response (Risk of 214(b) Skepticism)
                      </div>
                      <p className="mt-3 text-sm leading-6 text-[#475569] italic">
                        {cmp.weakAnswer}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-rose-800">
                        {cmp.weakFlaws.map((flaw) => (
                          <li key={flaw} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                            <span>{flaw}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#F0FDFA]/35 p-5 sm:p-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0D9488]">
                        <CheckCircle2 className="h-3 w-3" />
                        Strong Response (High Rubric Score)
                      </div>
                      <p className="mt-3 text-sm leading-6 font-medium text-[#0F172A]">
                        {cmp.strongAnswer}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-teal-100 pt-3 text-xs text-[#0F766E]">
                        {cmp.strongReasons.map((reason) => (
                          <li key={reason} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* 4-Pillar AI Scoring Rubric Grid */}
            <div className="mt-10 rounded-3xl border border-[#DBEAFE] bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                    VisaPrepAI F-1 Evaluation Engine
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                    How Your F-1 Mock Interview Is Scored (0 – 100 Rubric)
                  </h3>
                </div>
                <span className="rounded-full border border-[#BFDBFE] bg-white px-3.5 py-1 text-xs font-bold text-[#1D4ED8]">
                  4 Weighted Pillars
                </span>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {RUBRIC_CRITERIA.map((criterion) => (
                  <div
                    key={criterion.name}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-base font-bold text-[#0F172A]">{criterion.name}</h4>
                      <span className="shrink-0 rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#2563EB]">
                        {criterion.weight}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-[#0F172A]">
                      <strong className="text-[#0D9488]">High Score (85–100): </strong>
                      {criterion.highScoreCriteria}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-[#64748B]">
                      <strong className="text-rose-700">Common Red Flags: </strong>
                      {criterion.redFlags}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Cards */}
            <div className="mt-10 space-y-4">
              <h3 className="text-xl font-extrabold text-[#0F172A]">
                F-1 Interview Preparation FAQs
              </h3>
              {PILLAR_FAQS.map((faq) => (
                <article
                  key={faq.q}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <h4 className="text-sm font-bold text-[#0F172A] sm:text-base">{faq.q}</h4>
                  <p className="mt-1.5 text-sm leading-6 text-[#475569]">{faq.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: Primary CTA Linking into VisaPrepAI's AI Mock Interview Flow */}
        <section id="start-f1-practice" className="scroll-mt-24 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#1E3A8A] p-7 text-white shadow-[0_20px_48px_-14px_rgba(37,99,235,0.45)] sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    Section 4 &bull; Practice Out Loud Before Embassy Day
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Ready to Test Your F-1 Answers Against Our AI Consular Officer?
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                    Create your free Email OTP account, enter your university, Form I-20 costs, and
                    sponsor details in under 60 seconds, and receive instant 4-pillar rubric
                    feedback on your spoken responses.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Df1"
                      rel="nofollow"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#1D4ED8] shadow-md transition hover:bg-blue-50"
                    >
                      <Mic className="h-4 w-4" />
                      Start F-1 AI Mock Interview
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/f1-visa"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      View F-1 Simulator Page
                    </Link>
                    <Link
                      href="/pricing"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
                    >
                      See Plans &amp; Credits
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs lg:col-span-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-100">
                    <BookOpen className="h-4 w-4" />
                    Related Visa Guides
                  </div>
                  <ul className="mt-3.5 space-y-2.5 text-xs font-medium">
                    <li>
                      <Link href="/f1-visa" className="text-white hover:underline">
                        F-1 Student Visa Mock Interview Track &rarr;
                      </Link>
                    </li>
                    <li>
                      <Link href="/b1-b2-visa" className="text-white hover:underline">
                        B1/B2 Visitor Visa Interview Simulator &rarr;
                      </Link>
                    </li>
                    <li>
                      <Link href="/h1b-visa" className="text-white hover:underline">
                        H-1B Work Visa AI Mock Interview &rarr;
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/blog/us-f1-visa-interview-guide-pakistan-applicants"
                        className="text-blue-100 hover:text-white hover:underline"
                      >
                        F-1 Visa Guide for Pakistani Applicants &rarr;
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/blog/us-f1-visa-interview-guide-indian-applicants"
                        className="text-blue-100 hover:text-white hover:underline"
                      >
                        F-1 Visa Guide for Indian Applicants &rarr;
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-5 text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong>Independent Educational Disclaimer:</strong> VisaPrepAI is an independent AI
                communication practice simulator and is not affiliated with SEVP, USCIS, or the
                U.S. Department of State. We never provide legal immigration advice or guarantee
                official visa approval.
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
