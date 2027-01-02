import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "F-1 Student Visa Mock Interview AI Practice | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Simulate real US embassy F-1 student visa questions on study plans, finances, and home-country ties with instant AI rubric scoring.",
  path: "/f1-visa",
  image: "/images/landing/f1-hero-bg.webp",
  imageAlt: "Student practicing US F-1 visa mock interview with AI feedback on VisaPrepAI",
});

export default function F1VisaLandingPage() {
  return (
    <VisaTrackLanding
      canonicalPath="/f1-visa"
      heroVariant="cinematic"
      floatingPrompt={{
        eyebrow: "F-1 Consular Prompt",
        question: "Why did you choose this U.S. university, and how are your Form I-20 costs funded?",
        metricLabel: "AI Rubric Focus",
        metricValue: "Academic Fit • I-20 Math • 214(b) Ties",
        statusLabel: "F-1 Voice Ready",
      }}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "F-1 Student Visa" },
      ]}
      badge="US F-1 Academic Student Track"
      title="US F-1 Student Visa AI Mock Interview"
      description="Simulate realistic U.S. embassy F-1 student visa interviews out loud. Rehearse your study plan, Form I-20 funding breakdown, and Section 214(b) home-country ties with instant 4-pillar AI rubric scoring."
      primaryCta={{
        label: "Practice F-1 Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Df1",
      }}
      secondaryCta={{
        label: "Read 25 F-1 Questions Guide",
        href: "/f1-visa-interview-questions",
      }}
      imageSrc="/images/landing/f1-hero-bg.webp"
      imageAlt="Student applicant rehearsing US F-1 visa questions out loud with AI rubric feedback"
      imageBadge="F-1 AI Rubric Scoring"
      highlights={[
        "Study Plan & Major Fit",
        "Form I-20 Sponsor Clarity",
        "Section 214(b) Home Ties",
      ]}
      aeoSummaryTitle="How Consular Officers Evaluate US F-1 Student Visa Interviews"
      aeoDirectAnswer="During a 2-to-4 minute US F-1 student visa interview, consular officers rapidly evaluate three pillars: (1) Genuine academic fit—why your chosen U.S. university and curriculum build logically on your background, (2) Verified Form I-20 funding—exact first-year tuition, scholarship, loan, and sponsor income numbers, and (3) Non-immigrant intent under Section 214(b)—a realistic post-graduation career plan in your home country."
      quickFacts={[
        { label: "Visa Category", value: "F-1 Academic Student (SEVIS / Form I-20)" },
        { label: "Typical Consular Length", value: "2 – 4 minutes (4–7 targeted questions)" },
        { label: "Core Proof Documents", value: "Form I-20, DS-160, Transcripts, Financial Proof" },
        { label: "AI Scoring Pillars", value: "Academic Fit, I-20 Math, 214(b) Ties, Delivery" },
        { label: "Practice Languages", value: "English + 10 Support Languages (Urdu, Hindi & more)" },
      ]}
      focusSectionTitle="Core F-1 Interview Pillars Scored by VisaPrepAI"
      focusSectionSubtitle="Stop sounding memorized from YouTube templates. Rehearse crisp, authentic 2-to-3 sentence answers under realistic follow-up pressure."
      focusAreas={[
        {
          title: "University & Curriculum Specificity",
          detail:
            "Explain exact labs, required courses, capstones, or faculty alignment showing why this university matches your academic trajectory.",
        },
        {
          title: "Shortlist & Major Progression Logic",
          detail:
            "Articulate clearly how many schools you applied to, why you chose this admit over alternatives, and how any field switch connects to prior study or work.",
        },
        {
          title: "Form I-20 Costs & Sponsor Verification",
          detail:
            "Deliver first-year Form I-20 totals, scholarships, assistantships, education loan sanctions, and sponsor annual income smoothly without contradiction.",
        },
        {
          title: "Section 214(b) Post-Study Return Plans",
          detail:
            "Describe concrete target employers, salary economics, or family enterprise roles awaiting you back home after graduation.",
        },
      ]}
      qaSectionTitle="US F-1 Mock Interview: Weak vs. Strong Answer Examples"
      answerComparisons={[
        {
          question: "Why did you choose this U.S. university and why this specific program?",
          weakExample:
            "\"It is a very top-ranked university in America with great campus facilities and I always wanted to study in the USA.\"",
          strongApproach:
            "\"I chose UT Dallas for its M.S. in Business Analytics because of its applied econometrics track and $12,000 Dean's Excellence Scholarship, which builds directly on my two years as a data analyst.\"",
        },
        {
          question: "Who is sponsoring your education, and how will you cover living costs?",
          weakExample:
            "\"My father is a businessman and he has sufficient bank balance to pay everything easily.\"",
          strongApproach:
            "\"My first-year Form I-20 cost is $43,800. My $12,000 merit scholarship covers part of tuition, and my father—who earns $92,000 annually running a textile distribution firm—is covering the remaining $31,800 from $75,000 in liquid savings.\"",
        },
        {
          question: "What will you do immediately after completing your degree in the United States?",
          weakExample:
            "\"I will look for a full-time tech job on OPT and try to get H-1B sponsorship to stay in America.\"",
          strongApproach:
            "\"I plan to return home to join senior analytics teams at fintech and telecom firms in Karachi or Lahore, where U.S.-trained risk modeling specialists earn strong compensation near my family.\"",
        },
      ]}
      commonMistakes={[
        "Reciting generic praise about U.S. rankings instead of naming specific courses or career skills.",
        "Blanking out on exact Form I-20 tuition, scholarship amounts, or sponsor annual income figures.",
        "Framing OPT or H-1B immigration as your primary goal during a non-immigrant F-1 interview.",
        "Repeating stiff memorized scripts verbatim when the officer slightly rephrases a question.",
      ]}
      rubricDimensions={[
        {
          name: "Academic Coherence",
          weightNote: "University & Major Fit",
          focus: "Measures how logically your degree choice extends your transcripts, test prep, and work history.",
        },
        {
          name: "Financial Precision",
          weightNote: "I-20 Alignment",
          focus: "Checks exact tuition, scholarship, loan, and sponsor income numbers against your profile.",
        },
        {
          name: "Section 214(b) Ties",
          weightNote: "Non-Immigrant Intent",
          focus: "Evaluates realistic home-country career anchors, economic ROI, and family obligations.",
        },
        {
          name: "Spoken Authenticity",
          weightNote: "Delivery & Pacing",
          focus: "Coaches concise 2-to-3 sentence answers with zero memorized stiffness or filler.",
        },
      ]}
      faqHeading="US F-1 Student Visa Mock Interview FAQs"
      faqs={[
        {
          q: "How does VisaPrepAI score my F-1 student visa mock interview?",
          a: "After your live spoken session, VisaPrepAI evaluates your transcript across Academic Coherence, Financial Precision (I-20 math), Section 214(b) Non-Immigrant Ties, and Natural Delivery—highlighting weak phrasing and stronger sample responses.",
        },
        {
          q: "Can I practice the top 25 F-1 student visa questions before booking a session?",
          a: "Yes. Review our complete 25 US F-1 Student Visa Interview Questions & AI Scoring Rubric pillar guide, then launch an adaptive mock interview customized to your major, university, and sponsor setup.",
        },
        {
          q: "Does VisaPrepAI help if I previously received a Section 214(b) F-1 refusal?",
          a: "Yes. You can specify a prior refusal in your preparation profile so the AI officer probes what materially changed in your university rationale, funding clarity, and home-country ties.",
        },
        {
          q: "Do I need to enter my passport number or bank statements?",
          a: "No. VisaPrepAI uses privacy-first tap fields (university level, funding type, sponsor occupation) and never asks for passport numbers, SEVIS IDs, or bank account credentials.",
        },
      ]}
      relatedTracks={[
        {
          href: "/f1-visa-interview-questions",
          label: "25 F-1 Visa Interview Questions & Rubric",
          desc: "Complete categorized question bank + weak vs. strong answer anatomy",
        },
        {
          href: "/b1-b2-visa",
          label: "B1/B2 Visitor Visa Interview Simulator",
          desc: "Tourism, family visit & business travel consular prep",
        },
        {
          href: "/h1b-visa",
          label: "US H-1B Work Visa AI Mock Interview",
          desc: "Specialty occupation, petition & credential questioning",
        },
      ]}
      relatedArticles={[
        {
          href: "/f1-visa-interview-questions",
          title: "25 US F-1 Student Visa Interview Questions & AI Scoring Rubric",
        },
        {
          href: "/blog/us-f1-visa-interview-guide-pakistan-applicants",
          title: "US F-1 Visa Interview Guide for Pakistani Applicants",
        },
        {
          href: "/blog/us-f1-visa-interview-guide-indian-applicants",
          title: "US F-1 Visa Interview Guide for Indian Applicants",
        },
      ]}
      disclaimerText="VisaPrepAI is an independent educational interview simulator and is not affiliated with SEVP, USCIS, or the U.S. Department of State. We never provide legal advice or guarantee visa approval."
    />
  );
}
