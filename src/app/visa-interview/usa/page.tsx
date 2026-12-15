import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "US Visa Interview Preparation with AI",
  description:
    "Prepare for U.S. Embassy consular interviews across B1/B2 Visitor, F-1 Student, J-1 Exchange, and H-1B work visas with AI voice feedback.",
  path: "/visa-interview/usa",
  image: "/hero/practice-us-b1b2.jpg",
  imageAlt: "Applicant preparing for U.S. Embassy consular visa interview on VisaPrepAI",
});

export default function UsaVisaPage() {
  return (
    <VisaTrackLanding
      canonicalPath="/visa-interview/usa"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "United States Visas" },
      ]}
      badge="U.S. Consular Oral Interview Tracks"
      title="US Visa Interview Preparation (B1/B2, F-1, J-1 & Work)"
      description="Rehearse brief, accurate consular conversations out loud before standing at the U.S. Embassy window. Practice aligning your spoken story smoothly with your DS-160 and supporting documents."
      primaryCta={{
        label: "Practice US Visa Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/hero/practice-us-b1b2.jpg"
      imageAlt="Applicant preparing for U.S. Embassy consular visa interview on VisaPrep"
      imageBadge="DS-160 Aligned Coaching"
      highlights={["B1/B2 & F-1 Ready", "1–3 Min Consular Pacing", "Live AI Follow-Ups"]}
      aeoSummaryTitle="Understanding U.S. Embassy & Consular Interview Dynamics"
      aeoDirectAnswer="U.S. non-immigrant visa interviews (B1/B2, F-1, J-1, H-1B/L-1) center on quick face-to-face verification at the consular window—typically lasting 1 to 3 minutes. Officers already see your submitted DS-160 form on screen and use direct spoken follow-up questions to verify intent, funding honesty, professional or academic credentials, and home-country ties."
      quickFacts={[
        { label: "Supported US Tracks", value: "B1/B2, F-1, J-1 Exchange, H-1B / L-1" },
        { label: "Typical Consular Time", value: "90 seconds – 3.5 minutes" },
        { label: "Form Alignment Base", value: "DS-160 / Form I-20 / DS-2019 / I-797" },
        { label: "Recommended Tone", value: "Calm, direct, 2–3 sentences per prompt" },
        { label: "Practice Access", value: "Pro, Premium & Credit Packs • Web & Android App" },
      ]}
      subTracks={[
        {
          code: "B1/B2",
          title: "US B1/B2 Visitor Visa Interview",
          desc: "Tourism, family visits, medical travel & business meetings. Focused on clear itinerary, funding honesty, and Section 214(b) home ties.",
          href: "/b1-b2-visa",
        },
        {
          code: "F-1",
          title: "US F-1 Student Visa Interview",
          desc: "University admissions rationale, curriculum fit, Form I-20 funding breakdown, and realistic post-study home career goals.",
          href: "/f1-visa",
        },
        {
          code: "J-1",
          title: "US J-1 Exchange Visitor Visa",
          desc: "Cultural, research, or academic exchange goals, program sponsor clarity, DS-2019 details, and home return obligations.",
          href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
        },
        {
          code: "H-1B / L-1",
          title: "US Employment & Petition Visas",
          desc: "Specialty occupation duties, petitioner employer clarity, role tenure, and factual alignment with approved petition summaries.",
          href: "/h1b-visa",
        },
      ]}
      focusSectionTitle="Four Consular Principles Shared Across Every U.S. Visa"
      focusSectionSubtitle="Regardless of visa letter, clear oral precision makes every brief embassy exchange smoother."
      focusAreas={[
        {
          title: "Lead With the Direct Answer",
          detail:
            "Answer the officer's exact question in sentence one, then add one concrete supporting fact before pausing naturally.",
        },
        {
          title: "Zero DS-160 Contradictions",
          detail:
            "Keep trip length, sponsor income, university details, job tenure, and prior travel aligned with your submitted electronic form.",
        },
        {
          title: "Natural Conversation Over Memorized Scripts",
          detail:
            "Respond dynamically to slight phrasing changes instead of reciting identical pre-written paragraphs.",
        },
        {
          title: "Composure During Rapid Follow-Ups",
          detail:
            "Stay polite, concise, and factual even when officers ask skeptical clarification questions quickly.",
        },
      ]}
      qaSectionTitle="Cross-Category U.S. Consular Prompt Comparisons"
      answerComparisons={[
        {
          question: "Why are you traveling to the United States right now?",
          weakExample:
            "\"Just to look around or attend college/work if things turn out nicely over there.\"",
          strongApproach:
            "Give your exact non-immigrant category purpose immediately—specific vacation/conference dates (B1/B2), degree & university (F-1), or petition employer role (H-1B).",
        },
        {
          question: "How is your trip, degree, or transition funded?",
          weakExample:
            "\"Someone else is taking care of it so I didn't check the exact budget details.\"",
          strongApproach:
            "State your exact payer (personal salary savings, named parent sponsor income, scholarship, or employer compensation) cleanly.",
        },
        {
          question: "Have you visited the U.S. or other countries before?",
          weakExample:
            "\"Maybe years ago I went somewhere, I don't quite recall which country or when.\"",
          strongApproach:
            "Summarize recent international trips accurately with destination and duration—matching the travel history declared on your DS-160.",
        },
      ]}
      commonMistakes={[
        "Hesitating on basic details already printed on your DS-160, Form I-20, or job letter.",
        "Offering contradictory timelines between family members or employers.",
        "Speaking too rapidly or giving long unsolicited background histories.",
        "Using third-party memorized templates instead of factual personal explanations.",
      ]}
      rubricDimensions={[
        {
          name: "Profile Alignment",
          weightNote: "DS-160 Match",
          focus: "Flags any factual mismatch between spoken statements and your preparation profile.",
        },
        {
          name: "Answer Conciseness",
          weightNote: "Pacing",
          focus: "Measures whether key answers stay tight, structured, and crisp under time pressure.",
        },
        {
          name: "Follow-Up Resilience",
          weightNote: "Depth",
          focus: "Assesses clarity when probed on finances, ties, or travel intent.",
        },
        {
          name: "Delivery Clarity",
          weightNote: "Voice",
          focus: "Evaluates natural fluency and composed pacing without memorized stiffness.",
        },
      ]}
      faqHeading="US Consular Interview Preparation FAQs"
      faqs={[
        {
          q: "Why do U.S. embassy interviews move so quickly?",
          a: "Consular officers handle high daily applicant volumes and review your DS-160 beforehand. Short 1-to-3 minute interviews focus straight on verifying intent, credibility, and consistency.",
        },
        {
          q: "Which U.S. visa tracks are included inside VisaPrep?",
          a: "VisaPrep supports dedicated preparation setups for US B1/B2 Visitor, F-1 Student, J-1 Exchange, and H-1B/L-1 employment interviews across both Web and Android.",
        },
        {
          q: "What should I avoid bringing or saying at the consular window?",
          a: "Never exaggerate travel details or present inconsistent information. Answer concisely in 2 to 3 truthful sentences and share documents only if requested.",
        },
        {
          q: "Can I preview VisaPrep before purchasing a plan?",
          a: "Yes. You can create an Email OTP account for free, set up your consular profile, and watch or interact with the public demo (/demo) before purchasing credits.",
        },
        {
          q: "Does VisaPrep guarantee my U.S. visa will be issued?",
          a: "No. VisaPrep is an independent AI communication simulator for educational preparation. All visa adjudications are made exclusively by U.S. Department of State consular officers.",
        },
      ]}
      relatedTracks={[
        {
          href: "/visa-interview/usa/b1-b2",
          label: "Dedicated US B1/B2 Guide",
          desc: "Visitor, family & business interview simulator",
        },
        {
          href: "/visa-interview/usa/f1",
          label: "Dedicated US F-1 Guide",
          desc: "Form I-20, university fit & funding clarity",
        },
        {
          href: "/visa-interview/canada",
          label: "Canada Visa Preparation",
          desc: "Study Permit & Visitor TRV prep",
        },
      ]}
      relatedArticles={[
        {
          href: "/f1-visa-interview-questions",
          title: "25 US F-1 Student Visa Interview Questions & AI Scoring Rubric",
        },
        {
          href: "/blog/us-b1-b2-visa-interview-questions-and-sample-answers",
          title: "US B1/B2 Interview Questions & Sample Answers",
        },
        {
          href: "/blog/us-f1-student-visa-interview-complete-guide",
          title: "US F-1 Student Visa Complete Interview Guide",
        },
      ]}
      disclaimerText="VisaPrep is an independent AI communication practice tool and is not affiliated with the U.S. Embassy, Department of State, or USCIS. We never provide legal counsel or guarantee official visa outcomes."
    />
  );
}
