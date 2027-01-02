import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "F-1 Visa Interview Questions & Practice",
  description:
    "Practice US F-1 student visa interviews out loud. Rehearse university fit, Form I-20 funding breakdown, and post-graduation home career goals.",
  path: "/visa-interview/usa/f1",
  image: "/images/landing/f1-hero-bg.webp",
  imageAlt: "University applicant rehearsing US F-1 student visa questions out loud",
});

export default function UsF1Page() {
  return (
    <VisaTrackLanding
      canonicalPath="/visa-interview/usa/f1"
      heroVariant="product"
      productPreviewSrc="/media/screenshots/visaprep-report.webp"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "USA", href: "/visa-interview/usa" },
        { label: "US F-1 Student Visa" },
      ]}
      badge="US F-1 Academic Student Track"
      title="US F-1 Student Visa Interview Preparation"
      description="Practice articulating why you selected your U.S. university, how your degree advances your background, and how your Form I-20 tuition and living costs are funded—naturally and concisely out loud."
      primaryCta={{
        label: "Practice F-1 Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Df1",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/images/landing/f1-hero-bg.webp"
      imageAlt="University applicant rehearsing US F-1 student visa questions out loud"
      imageBadge="F-1 Academic & I-20 Focus"
      highlights={["University & Major Fit", "Form I-20 Funding Clarity", "Home Career Intent"]}
      aeoSummaryTitle="How US F-1 Student Visa Interviews Are Evaluated"
      aeoDirectAnswer="During a US F-1 student visa interview, the consular officer checks three essential pillars in 2 to 4 minutes: (1) Genuine student intent—why this university and curriculum match your prior study or career, (2) Credible Form I-20 funding—exact first-year tuition, scholarship, loan, or sponsor income breakdown, and (3) Non-immigrant intent—realistic career plans outside the United States after graduating."
      quickFacts={[
        { label: "Visa Category", value: "F-1 Academic Student (SEVIS / Form I-20)" },
        { label: "Typical Interview Length", value: "2 – 4 minutes (4–7 rapid questions)" },
        { label: "Core Proof Documents", value: "Form I-20, DS-160, Transcripts, Bank Support" },
        { label: "Ideal Response Rhythm", value: "2–3 crisp, non-scripted sentences" },
        { label: "Key Evaluation Risk", value: "Memorized scripts or unclear funding math" },
      ]}
      focusSectionTitle="Four Pillars Every F-1 Student Must Master Out Loud"
      focusSectionSubtitle="Officers quickly spot generic praise ('America has good education'). Practice specific academic and financial logic."
      focusAreas={[
        {
          title: "University & Curriculum Specificity",
          detail:
            "Reference concrete research labs, core courses, faculty focus, or curriculum tracks that connect your admit directly to your goals.",
        },
        {
          title: "University Shortlist Comparison",
          detail:
            "Explain rationally how many universities you applied to, which admitted you, and why your chosen campus fits best academically and financially.",
        },
        {
          title: "Form I-20 Funding Math & Sponsor Role",
          detail:
            "Summarize total Form I-20 cost, personal or parental savings, annual sponsor income, scholarships, and education loans without hesitation.",
        },
        {
          title: "Post-Graduation Home-Market Career Plan",
          detail:
            "Describe real job titles, industries, or family business plans awaiting you in your home country rather than staying indefinitely in the U.S.",
        },
      ]}
      qaSectionTitle="Sample US F-1 Questions: Weak vs. Strong Answer Examples"
      answerComparisons={[
        {
          question: "Why did you choose this university over the other U.S. schools you applied to?",
          weakExample:
            "\"Because it is ranked well, very famous in the USA, and has great campus life and nice weather.\"",
          strongApproach:
            "\"I received admits from three universities, and I chose Arizona State because its M.S. in Supply Chain offers dedicated analytics practicum courses and a $10,000 merit scholarship.\"",
        },
        {
          question: "Who is sponsoring your education, and what is their annual income?",
          weakExample:
            "\"My parents are rich and they have plenty of money in the bank to pay whatever is needed.\"",
          strongApproach:
            "\"My father is sponsoring my $44,500 first-year Form I-20 cost through $78,000 in liquid family savings alongside his annual income of $95,000 as a Civil Engineering Director.\"",
        },
        {
          question: "How does this degree build on your prior bachelor's study or work experience?",
          weakExample:
            "\"It doesn't really match my engineering bachelor's, I just want to switch into management.\"",
          strongApproach:
            "\"After completing my B.S. in Mechanical Engineering and working two years in manufacturing quality, this Industrial Systems degree adds the statistical modeling skills I need.\"",
        },
        {
          question: "What are your career plans immediately after completing your degree?",
          weakExample:
            "\"First I want to stay on OPT, find a permanent job in California, and settle down.\"",
          strongApproach:
            "\"I plan to return home and apply for Senior Operations Analyst roles across regional renewable energy manufacturers, where demand for U.S.-trained systems engineers is growing.\"",
        },
      ]}
      commonMistakes={[
        "Giving vague answers ('USA is the land of opportunity') instead of concrete curriculum facts.",
        "Not knowing your own Form I-20 tuition figure, scholarship amount, or sponsor's actual occupation.",
        "Focusing primarily on staying permanently in the U.S. or prioritizing post-study work over study goals.",
        "Sounding robotic from memorizing viral YouTube answer templates word-for-word.",
      ]}
      rubricDimensions={[
        {
          name: "Academic Coherence",
          weightNote: "Course Logic",
          focus: "Checks whether your degree selection connects logically to your transcripts and prior experience.",
        },
        {
          name: "Financial Precision",
          weightNote: "I-20 Clarity",
          focus: "Evaluates clear, contradiction-free numbers for tuition, living costs, scholarships, and sponsors.",
        },
        {
          name: "Non-Immigrant Ties",
          weightNote: "Home Plan",
          focus: "Reviews realistic post-graduation employment paths and family ties outside the United States.",
        },
        {
          name: "Natural Authenticity",
          weightNote: "Delivery",
          focus: "Helps replace stiff memorized paragraphs with conversational, confident speech.",
        },
      ]}
      faqHeading="US F-1 Student Visa Interview FAQs"
      faqs={[
        {
          q: "What questions do US F-1 visa officers ask most often?",
          a: "Officers commonly ask why you selected your university, what other schools admitted you, how your major connects to your previous study, who pays your Form I-20 expenses, what your sponsor does, and your career plan after graduation.",
        },
        {
          q: "Should I mention OPT during my F-1 student visa interview?",
          a: "While Optional Practical Training exists under F-1 regulations, your interview focus should emphasize your educational objectives in the U.S. and concrete long-term career opportunities back home—never permanent immigration intent.",
        },
        {
          q: "How exact should my Form I-20 funding numbers be?",
          a: "Know your total annual cost listed on Form I-20, any merit scholarship or assistantship, loan approval amounts, liquid family savings, and your sponsor's annual income smoothly without pulling out scripts.",
        },
        {
          q: "Can VisaPrep simulate tough follow-up questions if I previously had a 214(b) refusal?",
          a: "Yes. You can tailor your preparation profile to address university selection clarity, stronger funding explanation, and clearer post-graduation home-country career ties after an earlier refusal.",
        },
        {
          q: "How can I stop sounding memorized during F-1 practice?",
          a: "VisaPrep asks dynamic follow-up questions rather than static flashcards—forcing you to answer in your own words in 2 to 3 clear sentences while measuring factual consistency.",
        },
        {
          q: "Does VisaPrep guarantee F-1 visa approval?",
          a: "No. All F-1 visa decisions are made exclusively by U.S. consular officers. VisaPrep is strictly an independent communication training simulator.",
        },
      ]}
      relatedTracks={[
        {
          href: "/visa-interview/usa/b1-b2",
          label: "US B1/B2 Visitor Visa Prep",
          desc: "Tourism, business trips & family visit rehearsal",
        },
        {
          href: "/visa-interview/uk",
          label: "UK Student Route Credibility",
          desc: "CAS course knowledge & UKVI interview prep",
        },
        {
          href: "/visa-interview/canada",
          label: "Canada Study Permit Prep",
          desc: "DLI program rationale & GIC financial clarity",
        },
      ]}
      relatedArticles={[
        {
          href: "/blog/us-f1-visa-interview-guide-indian-applicants",
          title: "US F-1 Visa Interview Guide for Indian Applicants (Loans, I-20 & Consulates)",
        },
        {
          href: "/blog/us-f1-visa-interview-guide-pakistan-applicants",
          title: "US F-1 Visa Interview Guide for Pakistani Applicants (Islamabad, Karachi & Funding)",
        },
        {
          href: "/blog/how-to-prepare-after-section-214b-us-visa-refusal",
          title: "How to Prepare After a Section 214(b) US Visa Refusal: Spoken Checklist",
        },
      ]}
      disclaimerText="VisaPrep is not affiliated with SEVP, USCIS, or the U.S. Department of State. Voice practice simulations support communication readiness only and never provide legal advice or guaranteed outcomes."
    />
  );
}
