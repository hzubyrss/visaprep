import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "B1/B2 Tourist & Business Visa Interview Prep | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Prepare for US B1/B2 visitor visa interview questions with realistic consular follow-ups and clear answer improvement tips.",
  path: "/b1-b2-visa",
  image: "/images/landing/b1b2-hero-bg.webp",
  imageAlt: "Applicant practicing US B1/B2 visitor visa interview questions with AI feedback",
});

export default function B1B2VisaLandingPage() {
  return (
    <VisaTrackLanding
      canonicalPath="/b1-b2-visa"
      heroVariant="editorial"
      floatingPrompt={{
        eyebrow: "B1/B2 Window Prompt",
        question: "What is the exact purpose of your visit, how long will you stay, and who is paying?",
        metricLabel: "Consular Pacing",
        metricValue: "DS-160 Match • 10–20s Direct Reply",
        statusLabel: "B1/B2 Ready",
      }}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "B1/B2 Visitor Visa" },
      ]}
      badge="US B1 Business & B2 Tourism Track"
      title="B1/B2 Visitor Visa Interview Simulator"
      description="Prepare for US B1/B2 tourist, family visit, and business visa interview questions out loud. Practice crisp 2-to-3 sentence answers with realistic consular follow-ups, DS-160 alignment checks, and instant improvement tips."
      primaryCta={{
        label: "Practice B1/B2 Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Db1-b2",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/images/landing/b1b2-hero-bg.webp"
      imageAlt="Applicant preparing for US B1/B2 tourist and business visa interview on VisaPrepAI"
      imageBadge="B1/B2 Consular Simulator"
      highlights={[
        "Clear Trip Purpose & Dates",
        "DS-160 Factual Alignment",
        "Strong Home Return Ties",
      ]}
      aeoSummaryTitle="What US Consular Officers Test in B1/B2 Visitor Visa Interviews"
      aeoDirectAnswer="Most US B1/B2 consular interviews conclude in 90 seconds to 3 minutes. Officers already see your DS-160 form on screen and use direct follow-up questions to verify temporary intent under Section 214(b): an exact travel purpose and schedule, credible self-funding or sponsorship, and stable career, business, or family reasons ensuring you return home on time."
      quickFacts={[
        { label: "Visa Categories", value: "B-1 (Business / Meetings) & B-2 (Tourism / Family)" },
        { label: "Typical Interview Time", value: "90 seconds – 3 minutes (3–6 rapid questions)" },
        { label: "Ideal Answer Structure", value: "2–3 direct sentences grounded in DS-160 facts" },
        { label: "Key Evaluation Risk", value: "Vague itineraries or contradicting DS-160 details" },
        { label: "Practice Languages", value: "English + Urdu, Hindi, Arabic & 8 more" },
      ]}
      focusSectionTitle="Four Areas Every B1/B2 Applicant Must Answer Clearly"
      focusSectionSubtitle="VisaPrepAI dynamically follows up on your trip type—solo tourism, parents visiting family, medical travel, or trade conferences."
      focusAreas={[
        {
          title: "Exact Purpose, Cities & Travel Dates",
          detail:
            "State your target cities, arrival/return dates, and reason for travel cleanly without rambling or vague 'just exploring' answers.",
        },
        {
          title: "Employment Stability & Leave Approval",
          detail:
            "Summarize your job title, company tenure, monthly income, or business ownership along with approved leave dates in two crisp sentences.",
        },
        {
          title: "Trip Funding & Budget Realism",
          detail:
            "Clarify whether your trip is self-funded from personal income or sponsored by an employer or U.S. host while keeping figures realistic.",
        },
        {
          title: "Section 214(b) Return Anchors",
          detail:
            "Communicate active work duties, business operations, property, or immediate family obligations bringing you back on schedule.",
        },
      ]}
      qaSectionTitle="US B1/B2 Interview: Weak vs. Strong Answer Improvements"
      answerComparisons={[
        {
          question: "What is the purpose of your visit to the United States, and how long will you stay?",
          weakExample:
            "\"I want to visit America for tourism and meet some friends, maybe for a month or two depending on how I feel.\"",
          strongApproach:
            "\"I am traveling to New York and Washington, D.C. for 11 days from November 6 to November 17 on approved annual leave to visit landmarks and attend my sister's graduation.\"",
        },
        {
          question: "Who is paying for your flights, hotels, and expenses?",
          weakExample:
            "\"My brother lives in Texas and he said he will take care of everything once I land.\"",
          strongApproach:
            "\"I am paying for my own flights and hotels—budgeted at $3,400—from my salary savings as a Senior Procurement Lead, where I have worked for five years.\"",
        },
        {
          question: "Why will you return home after this trip?",
          weakExample:
            "\"I have my whole life here and I would never break immigration rules.\"",
          strongApproach:
            "\"I am scheduled to resume work on November 19 for our year-end supplier audits, and my spouse and two school-aged children are staying home while I travel.\"",
        },
      ]}
      commonMistakes={[
        "Giving answers that contradict travel dates, salary, prior refusals, or U.S. relatives listed on your DS-160.",
        "Delivering 45-second defensive monologues instead of answering the officer's exact question first.",
        "Being unsure about your U.S. host's immigration status, city, or employer if visiting relatives.",
        "Shoving unrequested folders of documents toward the window before being asked.",
      ]}
      rubricDimensions={[
        {
          name: "DS-160 Consistency",
          weightNote: "Fact Check",
          focus: "Detects mismatches across travel dates, cities, job role, and sponsor facts.",
        },
        {
          name: "Concise Directness",
          weightNote: "Window Pacing",
          focus: "Scores crisp 10-to-20 second responses tailored for busy consular queues.",
        },
        {
          name: "Home-Ties Clarity",
          weightNote: "214(b) Proof",
          focus: "Evaluates clear career, business, and family anchors supporting temporary travel.",
        },
        {
          name: "Calm Composure",
          weightNote: "Follow-Ups",
          focus: "Tests steadiness when the AI officer interrupts or probes skeptical details.",
        },
      ]}
      faqHeading="US B1/B2 Visitor Visa Simulator FAQs"
      faqs={[
        {
          q: "Can parents practice US B1/B2 interviews in Urdu or Hindi first?",
          a: "Yes. VisaPrepAI supports 11 practice languages—including Urdu, Hindi, Arabic, Punjabi, and Spanish—so parents and first-time travelers can organize clear answers before practicing in English or planning interpreter options.",
        },
        {
          q: "What follow-up questions does the B1/B2 simulator ask?",
          a: "It asks realistic consular follow-ups on itinerary specificity, hotel vs. relative stay, job tenure, employer leave approval, trip budget, previous international travel, and prior Section 214(b) refusals.",
        },
        {
          q: "How long should each B1/B2 answer be?",
          a: "Aim for 2 to 3 factual sentences (roughly 10 to 20 seconds). Answer directly in sentence one, add one concrete fact, and stop cleanly for the officer's next question.",
        },
        {
          q: "Does VisaPrepAI guarantee my B1/B2 visitor visa will be approved?",
          a: "No. VisaPrepAI is strictly an independent AI communication simulator. Official visa eligibility decisions belong solely to U.S. Department of State consular officers.",
        },
      ]}
      relatedTracks={[
        {
          href: "/f1-visa",
          label: "US F-1 Student Visa AI Mock Interview",
          desc: "University fit, Form I-20 funding & study plans",
        },
        {
          href: "/h1b-visa",
          label: "US H-1B Work Visa AI Mock Interview",
          desc: "Specialty occupation duties & petitioner clarity",
        },
        {
          href: "/f1-visa-interview-questions",
          label: "25 F-1 Visa Questions & AI Rubric",
          desc: "Deep-dive student visa question bank & scoring guide",
        },
      ]}
      relatedArticles={[
        {
          href: "/blog/us-b1-b2-visa-interview-questions-and-sample-answers",
          title: "Top US B1/B2 Visa Interview Questions & Sample Answers",
        },
        {
          href: "/blog/us-b1-b2-visitor-visa-interview-guide-for-parents-urdu-hindi-tips",
          title: "US B1/B2 Guide for Parents Visiting Children Abroad (Urdu & Hindi Tips)",
        },
        {
          href: "/blog/how-to-prepare-after-section-214b-us-visa-refusal",
          title: "How to Prepare After a Section 214(b) US Visa Refusal",
        },
      ]}
      disclaimerText="VisaPrepAI is an independent educational voice practice tool and is not affiliated with the U.S. Department of State or any U.S. Embassy. We provide no legal counsel or visa guarantees."
    />
  );
}
