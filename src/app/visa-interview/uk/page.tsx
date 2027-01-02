import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "UK Student & Visitor Visa Interview Prep",
  description:
    "Practice UK Student Route credibility interviews and Standard Visitor questions out loud. Rehearse CAS modules, UKVI funds, and return ties.",
  path: "/visa-interview/uk",
  image: "/images/landing/uk-hero-bg.webp",
  imageAlt: "Applicant preparing for a UKVI Student Route credibility interview",
});

export default function UkVisaPage() {
  return (
    <VisaTrackLanding
      canonicalPath="/visa-interview/uk"
      heroVariant="cinematic"
      floatingPrompt={{
        eyebrow: "UKVI Credibility Prompt",
        question: "Can you name core modules on your CAS syllabus and explain your UK living budget?",
        metricLabel: "UKVI Focus",
        metricValue: "CAS Modules • Genuine Student Check",
        statusLabel: "UKVI Ready",
      }}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "United Kingdom Visa" },
      ]}
      badge="UKVI Credibility & Standard Visitor Track"
      title="UK Visa Interview Preparation (Student Route & Visitor)"
      description="Prepare for UK Visas and Immigration (UKVI) Student Route credibility checks and Standard Visitor questions with realistic AI voice conversations covering CAS course logic, finances, and home ties."
      primaryCta={{
        label: "Practice UK Visa Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Duk-student",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/images/landing/uk-hero-bg.webp"
      imageAlt="Applicant preparing for a UKVI Student Route credibility interview on laptop"
      imageBadge="UKVI Credibility Alignment"
      highlights={["CAS Module Fluency", "Tuition & Maintenance Clarity", "Genuine Student Focus"]}
      aeoSummaryTitle="What UKVI Evaluates in a UK Visa Credibility Interview"
      aeoDirectAnswer="UK Visas and Immigration (UKVI) uses Student Route credibility interviews—commonly conducted via video or audio link at Visa Application Centres—to verify that you are a genuine student. Officers test personal knowledge of your chosen UK university, exact course modules on your Confirmation of Acceptance for Studies (CAS), realistic accommodation and tuition/maintenance budget math, and clear post-study career goals."
      quickFacts={[
        { label: "Covered UK Visas", value: "Student Route Credibility & Standard Visitor" },
        { label: "Typical Format", value: "Structured Video / Audio Credibility Interview" },
        { label: "Key Document Base", value: "CAS Letter, Sponsor Funds, Course Syllabus" },
        { label: "Critical Assessment", value: "Specific knowledge of modules & living costs" },
        {
          label: "Practice Access",
          value: "Mobile Browser Web App (Android & iOS — No Download Needed)",
        },
      ]}
      focusSectionTitle="What UKVI Interviewers Expect From Genuine Applicants"
      focusSectionSubtitle="Generic statements about UK reputation aren't enough—demonstrate thorough personal research into your university and budget."
      focusAreas={[
        {
          title: "University & CAS Module Familiarity",
          detail:
            "Know why you picked that UK city and university, name core modules, assessment methods, and how the degree supports your career plan.",
        },
        {
          title: "Tuition Deposit & Maintenance Cost Math",
          detail:
            "Break down tuition fees, CAS deposit paid, required UKVI living funds, sponsor earnings, and accommodation expenses cleanly.",
        },
        {
          title: "Educational & Employment Gaps Explained",
          detail:
            "Provide a clear, honest timeline covering any study gap, career transition, or previous UK/international visa refusals.",
        },
        {
          title: "Standard Visitor & Return Ties",
          detail:
            "For UK Visitor visas, articulate exact hotel/host arrangements, employer leave approval, and strong family or career obligations at home.",
        },
      ]}
      qaSectionTitle="Sample UKVI Questions: Weak vs. Strong Answer Examples"
      answerComparisons={[
        {
          question: "Why did you choose this UK university and course instead of studying locally?",
          weakExample:
            "\"Because UK degrees are only one year, universally respected, and my consultant recommended this city.\"",
          strongApproach:
            "\"I selected University of Leeds MSc Data Science because its core modules in Cloud Computing and Applied Machine Learning directly complement my software bachelor's and two years in retail analytics.\"",
        },
        {
          question: "Can you name key modules in your degree and how you will be assessed?",
          weakExample:
            "\"I think it has finance and management subjects, mostly exams or assignments probably.\"",
          strongApproach:
            "\"Term one focuses on Financial Econometrics and Risk Modeling, followed by Corporate Treasury and a summer capstone dissertation assessed through coursework and technical case projects.\"",
        },
        {
          question: "How are you funding your tuition and monthly living expenses in the UK?",
          weakExample:
            "\"My father arranged a bank letter and paid some fees; I haven't calculated monthly rent yet.\"",
          strongApproach:
            "\"Annual tuition is £18,500, of which I paid a £5,000 deposit. The remaining tuition plus £1,136/month living requirement are covered by £31,000 in matured family savings and my mother's business income.\"",
        },
      ]}
      commonMistakes={[
        "Saying 'my agent picked the university/course'—UKVI strictly tests personal academic ownership.",
        "Not knowing basic module titles, campus city, or realistic weekly/monthly accommodation costs.",
        "Failing to explain employment gaps or changes between an earlier degree and your UK program.",
        "Reading rehearsed answers stiffly instead of answering direct follow-ups conversationally.",
      ]}
      rubricDimensions={[
        {
          name: "Academic Ownership",
          weightNote: "CAS Syllabus",
          focus: "Evaluates genuine personal familiarity with modules, campus facilities, and course structure.",
        },
        {
          name: "Financial Accuracy",
          weightNote: "UKVI Budget",
          focus: "Checks clarity on deposits, remaining tuition, maintenance funds, and sponsor proof.",
        },
        {
          name: "Timeline Consistency",
          weightNote: "Gap Clarity",
          focus: "Reviews logical progression across prior schooling, work experience, and future goals.",
        },
        {
          name: "English Readiness",
          weightNote: "Live Speech",
          focus: "Assesses smooth, natural English comprehension and response pace without robotic scripting.",
        },
      ]}
      faqHeading="UK Visa & Credibility Interview FAQs"
      faqs={[
        {
          q: "Why does UKVI conduct Student Route credibility interviews?",
          a: "UKVI uses credibility interviews to confirm that Student Route applicants possess genuine educational intent, accurate understanding of their course and costs, adequate English proficiency, and truthful application facts.",
        },
        {
          q: "What questions are asked in a UK university CAS credibility interview?",
          a: "Expect questions about why you picked the UK, why that specific university, course modules and credits, campus accommodation, exact tuition deposit and living budget, study gaps, and career goals afterward.",
        },
        {
          q: "Should I mention wanting to settle permanently in the UK during a Student Route check?",
          a: "No. Your credibility answers should demonstrate genuine motivation to study the chosen degree and pursue credible career plans, respecting temporary student visa rules.",
        },
        {
          q: "Can Standard Visitor applicants also practice on VisaPrep?",
          a: "Yes. You can configure VisaPrep for UK Standard Visitor tourism, family visits, or business trips covering itinerary dates, sponsor funding, and return employment ties.",
        },
        {
          q: "Does VisaPrep guarantee UKVI approval or replace university CAS checks?",
          a: "No. VisaPrep is an independent AI communication training simulator and is not affiliated with UKVI, the UK Home Office, or universities. All immigration decisions belong solely to UKVI.",
        },
      ]}
      relatedTracks={[
        {
          href: "/f1-visa",
          label: "US F-1 Student Visa Prep",
          desc: "Compare U.S. Form I-20 & consular F-1 prep",
        },
        {
          href: "/visa-interview/canada",
          label: "Canada Study Permit & TRV",
          desc: "DLI course logic & proof of funds prep",
        },
        {
          href: "/visa-interview/australia",
          label: "Australia Visa Prep (500 & 600)",
          desc: "Genuine Student (GS) & Visitor phone checks",
        },
      ]}
      relatedArticles={[
        {
          href: "/blog/australia-genuine-student-gs-and-uk-pre-cas-interview-questions",
          title: "UK Pre-CAS & Australia Genuine Student (GS) Credibility Interview Questions",
        },
        {
          href: "/blog/uk-student-route-credibility-interview-guide",
          title: "UK Student Route Credibility Interview Preparation Guide",
        },
        {
          href: "/blog/us-b1-b2-visitor-visa-interview-guide-for-parents-urdu-hindi-tips",
          title: "Visitor Visa Interview Guide for Parents Visiting Children Abroad (Urdu & Hindi Tips)",
        },
      ]}
      disclaimerText="VisaPrep is an independent AI educational practice platform and is not affiliated with UK Visas and Immigration (UKVI), the Home Office, or any UK university. We never guarantee visa approval."
    />
  );
}
