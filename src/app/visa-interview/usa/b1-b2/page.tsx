import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "B1/B2 Visa Interview Questions & Practice",
  description:
    "Prepare for your US B1/B2 tourist or business visa interview with realistic AI voice practice, DS-160 consistency checks, and sample answers.",
  path: "/visa-interview/usa/b1-b2",
  image: "/images/landing/b1b2-hero-bg.webp",
  imageAlt: "Applicant practicing US B1/B2 tourist and business visa answers on VisaPrepAI",
});

export default function UsB1B2Page() {
  return (
    <VisaTrackLanding
      canonicalPath="/visa-interview/usa/b1-b2"
      heroVariant="cinematic"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "USA", href: "/visa-interview/usa" },
        { label: "US B1/B2 Visitor Visa" },
      ]}
      badge="US Business (B1) & Tourism (B2) Visitor Track"
      title="US B1/B2 Visitor Visa Interview Preparation"
      description="Practice a concise, high-clarity US B1/B2 consular conversation out loud. VisaPrep simulates real follow-up questioning on trip purpose, funding, and home-country ties while scoring alignment with your DS-160 profile."
      primaryCta={{
        label: "Practice B1/B2 Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Db1-b2",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/images/landing/b1b2-hero-bg.webp"
      imageAlt="Applicant practicing US B1/B2 tourist and business visa answers out loud on VisaPrep"
      imageBadge="B1/B2 Consular Simulation"
      highlights={["Purpose & Itinerary", "Sponsor & Income Alignment", "Strong Return Ties"]}
      aeoSummaryTitle="What Consular Officers Assess in a US B1/B2 Visa Interview"
      aeoDirectAnswer="A US B1/B2 visitor visa interview typically lasts 1 to 3 minutes at a U.S. embassy or consulate window. Because consular officers review your electronic DS-160 before you speak, live questioning verifies temporary intent under Section 214(b): whether you have a clear, realistic travel schedule, verifiable funds or sponsorship, and stable employment, business, or family reasons to return home on schedule."
      quickFacts={[
        { label: "Visa Categories", value: "B1 (Business) / B2 (Tourism & Medical)" },
        { label: "Typical Window Duration", value: "90 seconds – 3 minutes (3–6 questions)" },
        { label: "Ideal Answer Length", value: "2–3 direct sentences (10–20 seconds)" },
        { label: "Primary Alignment Doc", value: "DS-160, Leave Letter, Trip Budget" },
        { label: "Practice Languages", value: "11 Live Languages + English Coaching" },
      ]}
      focusSectionTitle="Six Areas Every B1/B2 Applicant Must Explain Clearly"
      focusSectionSubtitle="VisaPrep adapts questions around your exact trip type—tourism, family event, trade fair, or client meetings."
      focusAreas={[
        {
          title: "Specific Travel Purpose & Dates",
          detail:
            "State exact destination cities, arrival/return dates, and concrete plans—whether attending a conference, trade show, wedding, or sightseeing.",
        },
        {
          title: "Employment, Income & Leave Approval",
          detail:
            "Summarize your job title, employer tenure, monthly or annual income, and approved paid time off clearly without exaggeration.",
        },
        {
          title: "Trip Funding & Realistic Budget",
          detail:
            "Explain whether you are paying personally from savings or supported by an employer/host, keeping figures consistent with your DS-160.",
        },
        {
          title: "Strong Home-Country Return Ties",
          detail:
            "Articulate ongoing work responsibilities, family obligations, property, or study commitments anchoring your scheduled return.",
        },
      ]}
      qaSectionTitle="Sample US B1/B2 Questions: Weak vs. Strong Answer Structure"
      answerComparisons={[
        {
          question: "What is the purpose of your trip to the United States?",
          weakExample:
            "\"I just want to see America and relax for a bit, maybe visit New York and meet whoever is around.\"",
          strongApproach:
            "\"I am visiting Chicago and New York for 12 days from October 10 to October 22 on approved annual leave to attend my cousin's wedding and visit major landmarks.\"",
        },
        {
          question: "Who is paying for your travel expenses?",
          weakExample:
            "\"My relative said they will handle everything once I reach there, or maybe I have some money.\"",
          strongApproach:
            "\"I am self-funding my entire trip—approximately $3,200 for flights, hotels, and meals—from my personal salary savings as a Senior Accountant at Apex Logistics.\"",
        },
        {
          question: "What do you do for a living, and how long have you worked there?",
          weakExample:
            "\"I do computer business and freelance consulting for various companies whenever projects come.\"",
          strongApproach:
            "\"I am a Product Operations Manager at Harbor Tech, where I have worked full-time for four years leading a six-person logistics team, and my employer approved 14 days of leave.\"",
        },
        {
          question: "Why should the officer expect you to return home after your trip?",
          weakExample:
            "\"Of course I will come back, I love my home country and have never stayed anywhere illegally.\"",
          strongApproach:
            "\"I am required back at my office on October 24 for Q4 client onboarding, and my spouse and school-aged children remain at home while I travel.\"",
        },
      ]}
      commonMistakes={[
        "Contradicting your DS-160 travel dates, salary, prior refusals, or U.S. relative details.",
        "Delivering 60-second memorized speeches before the officer finishes asking a short question.",
        "Giving vague travel answers ('just exploring anywhere') without hotel/city specificity.",
        "Oversharing unrequested bank documents unless the officer asks to view supporting records.",
      ]}
      rubricDimensions={[
        {
          name: "Factual Consistency",
          weightNote: "Core Check",
          focus: "Compares spoken dates, cities, job role, and sponsor facts against your setup profile.",
        },
        {
          name: "Concise Directness",
          weightNote: "Consular Pacing",
          focus: "Rewards crisp 2-to-3 sentence answers with zero filler or rambling.",
        },
        {
          name: "Home-Ties Completeness",
          weightNote: "214(b) Readiness",
          focus: "Evaluates how clearly you connect employment, family, and financial ties.",
        },
        {
          name: "Calm Spoken Delivery",
          weightNote: "Live Audio",
          focus: "Tracks turn-taking poise when interrupted or asked unexpected follow-ups.",
        },
      ]}
      faqHeading="US B1/B2 Visitor Visa Practice FAQs"
      faqs={[
        {
          q: "How long does a real US B1/B2 visa interview take?",
          a: "Most US B1/B2 consular interviews take between 90 seconds and 3 minutes. Consular officers evaluate many applicants each morning, so clear, direct answers make communication significantly easier.",
        },
        {
          q: "What are the most common US B1/B2 interview questions?",
          a: "Officers most frequently ask about the specific purpose of your trip, intended duration, cities you will visit, current occupation and income, who is paying for the trip, U.S. contacts, and prior international travel.",
        },
        {
          q: "How does VisaPrep help with Section 214(b) readiness?",
          a: "Under U.S. law, consular officers verify that visitor applicants intend a temporary stay. VisaPrep helps you explain your career stability, approved leave, travel budget, and family ties calmly and consistently without sounding scripted.",
        },
        {
          q: "Do I have to enter passport numbers or bank account details into VisaPrep?",
          a: "Never. VisaPrep follows strict data minimization and explicitly asks users not to submit passport numbers, national IDs, or bank account credentials.",
        },
        {
          q: "Can I practice in Urdu, Hindi, or Arabic before switching to English?",
          a: "Yes. You can clarify your timeline in 11 supported languages—including Urdu, Hindi, Arabic, Spanish, and French—and also practice speaking directly in English before embassy day.",
        },
        {
          q: "Does VisaPrep guarantee US B1/B2 visa approval?",
          a: "No. VisaPrep is strictly an independent educational voice simulator for interview communication rehearsal. All visa eligibility decisions rest solely with U.S. Department of State consular officers.",
        },
      ]}
      relatedTracks={[
        {
          href: "/visa-interview/usa/f1",
          label: "US F-1 Student Visa Prep",
          desc: "University fit, Form I-20 funding & return career logic",
        },
        {
          href: "/visa-interview/uk",
          label: "UK Visitor & Student Route Prep",
          desc: "Standard Visitor & UKVI credibility rehearsals",
        },
        {
          href: "/visa-interview/canada",
          label: "Canada TRV & Study Permit",
          desc: "IRCC purpose of visit & CBSA border readiness",
        },
      ]}
      relatedArticles={[
        {
          href: "/blog/us-b1-b2-visitor-visa-interview-guide-for-parents-urdu-hindi-tips",
          title: "US B1/B2 Visitor Visa Guide for Parents Visiting Children Abroad (Urdu & Hindi Tips)",
        },
        {
          href: "/blog/how-to-prepare-after-section-214b-us-visa-refusal",
          title: "How to Prepare After a Section 214(b) US Visa Refusal",
        },
        {
          href: "/blog/us-b1-b2-visa-interview-questions-and-sample-answers",
          title: "Top US B1/B2 Visa Interview Questions & Sample Answers",
        },
      ]}
      disclaimerText="VisaPrep is an independent AI communication practice platform and is not affiliated with the U.S. Department of State, U.S. Embassies, or any government agency. We provide no legal advice and never guarantee official visa decisions."
    />
  );
}
