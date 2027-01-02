import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "H-1B Work Visa Mock Interview AI Simulator | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Practice real US H-1B specialty occupation visa officer questions on role duties, employer petition, and credentials with AI feedback.",
  path: "/h1b-visa",
  image: "/images/landing/h1b-hero-bg.webp",
  imageAlt: "Technology professional practicing US H-1B specialty occupation visa interview questions",
});

export default function H1BVisaLandingPage() {
  return (
    <VisaTrackLanding
      canonicalPath="/h1b-visa"
      heroVariant="cinematic"
      floatingPrompt={{
        eyebrow: "H-1B Stamping Prompt",
        question: "Walk me through your specialty occupation duties and who supervises your daily work.",
        metricLabel: "Petition Alignment",
        metricValue: "Form I-129 • LCA Wage & Worksite",
        statusLabel: "H-1B Ready",
      }}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "H-1B Work Visa" },
      ]}
      badge="US H-1B Specialty Occupation Track"
      title="US H-1B Work Visa AI Mock Interview"
      description="Practice real U.S. consular H-1B specialty occupation visa questions out loud. Master crisp explanations of your technical role duties, Form I-129 employer petition, client-site supervision, and academic credentials with instant AI feedback."
      primaryCta={{
        label: "Practice H-1B Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Demployment",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/images/landing/h1b-hero-bg.webp"
      imageAlt="Professional practicing H-1B specialty occupation visa interview answers on VisaPrepAI"
      imageBadge="H-1B Specialty Occupation Prep"
      highlights={[
        "Role Duties & Specialty Fit",
        "Employer & Client Clarity",
        "Form I-129 / LCA Alignment",
      ]}
      aeoSummaryTitle="What Consular Officers Verify in US H-1B Visa Stamping Interviews"
      aeoDirectAnswer="Although H-1B is a dual-intent specialty occupation classification approved by USCIS on Form I-797, consular officers conduct brief 2-to-4 minute interviews to confirm petition legitimacy: whether your day-to-day technical duties genuinely require a specialized bachelor's or master's degree, who supervises your work (especially at third-party client sites), whether your LCA wage and worksite match your DS-160, and whether your prior U.S. status (such as F-1/OPT/CPT) remained compliant."
      quickFacts={[
        { label: "Visa Category", value: "H-1B Specialty Occupation (Form I-129 / I-797 / LCA)" },
        { label: "Typical Consular Time", value: "2 – 4 minutes (4–7 targeted verification prompts)" },
        { label: "Core Proof Documents", value: "I-797A/B Approval, LCA, DS-160, Employment Letter" },
        { label: "High-Scrutiny Areas", value: "Specialty Duties, EVC/Client Supervision, Wage/Location" },
        { label: "Practice Access", value: "Interactive AI Voice Simulator • Instant Rubric" },
      ]}
      focusSectionTitle="Four H-1B Verification Pillars Tested at the Consular Window"
      focusSectionSubtitle="Officers check whether your real spoken explanation aligns seamlessly with your Form I-129 petition and Labor Condition Application (LCA)."
      focusAreas={[
        {
          title: "Specialty Occupation Duties in Plain English",
          detail:
            "Summarize your core engineering, finance, or clinical duties in 2 to 3 concrete sentences demonstrating why a specialized degree is essential—avoiding vague buzzwords.",
        },
        {
          title: "Petitioner Employer & Supervision Structure",
          detail:
            "Articulate who your direct employer is, how your manager assigns and reviews work, and how third-party client projects (if applicable) maintain employer-employee control.",
        },
        {
          title: "Degree, Experience & Credential Alignment",
          detail:
            "Connect your bachelor's or master's coursework and prior work history cleanly to the SOC specialty occupation listed in your LCA.",
        },
        {
          title: "Salary, Worksite & Prior Status Consistency",
          detail:
            "State your exact annual salary, remote or worksite location, and prior F-1/OPT/CPT history smoothly with zero contradictions against your DS-160.",
        },
      ]}
      qaSectionTitle="US H-1B Visa Interview: Weak vs. Strong Answer Examples"
      answerComparisons={[
        {
          question: "What will your day-to-day job duties be as a Software Engineer for this petitioner?",
          weakExample:
            "\"I do coding, testing, bug fixes, and work with agile teams on whatever projects the client assigns.\"",
          strongApproach:
            "\"I architect distributed payment APIs in Java and Kafka, design database schemas for high-throughput settlement pipelines, and review production reliability metrics—requiring applied computer science fundamentals from my Master's degree.\"",
        },
        {
          question: "Who is your actual employer, and who directs your daily work?",
          weakExample:
            "\"I'm hired by Apex Staffing, though basically I report to the client's tech lead at the bank every day.\"",
          strongApproach:
            "\"My petitioner and employer is Apex Cloud Solutions. I work on a multi-year systems integration contract for a banking client, while my Apex Engineering Manager conducts weekly sprint reviews, performance evaluations, and approves all leave.\"",
        },
        {
          question: "How does your prior bachelor's degree qualify you for this H-1B specialty role?",
          weakExample:
            "\"I learned IT through online certificates and my company trained me after my non-tech degree.\"",
          strongApproach:
            "\"I hold a B.S. in Electrical & Computer Engineering covering algorithms, operating systems, and embedded networks, complemented by four years of progressive backend software engineering documented in my credential evaluation.\"",
        },
      ]}
      commonMistakes={[
        "Describing job duties so generically ('fixing bugs, attending meetings') that the officer questions specialty-occupation complexity (triggering 221(g)).",
        "Confusing third-party client management with petitioner employer supervision in EVC consulting setups.",
        "Hesitating or giving mismatched figures on your LCA annual salary, work city, or hybrid worksite address.",
        "Struggling to explain prior F-1 Day-1 CPT, OPT unemployment gaps, or H-1B transfer timelines concisely.",
      ]}
      rubricDimensions={[
        {
          name: "Specialty Clarity",
          weightNote: "I-129 Match",
          focus: "Verifies whether your spoken duties clearly require specialized academic training.",
        },
        {
          name: "Employer & LCA Accuracy",
          weightNote: "Petition Facts",
          focus: "Checks consistent phrasing around petitioner control, salary, and worksite location.",
        },
        {
          name: "Credential Alignment",
          weightNote: "Degree Fit",
          focus: "Evaluates how persuasively you link your university coursework to the offered role.",
        },
        {
          name: "Composed Conciseness",
          weightNote: "221(g) Defense",
          focus: "Measures calm, direct responses when probed on client sites or prior U.S. status.",
        },
      ]}
      faqHeading="US H-1B Work Visa Interview Simulator FAQs"
      faqs={[
        {
          q: "Does VisaPrepAI cover H-1B first-time stamping, extensions, and employer transfers?",
          a: "Yes. You can tailor your preparation notes to rehearse first-time H-1B consular stamping, F-1-to-H-1B change-of-status interviews, employer transfers, and third-party client worksite questions.",
        },
        {
          q: "Why do consular officers ask detailed H-1B questions when USCIS already approved Form I-797?",
          a: "Consular officers verify that your real job duties, worksite, compensation, and employer-employee relationship match the representations made in Form I-129 and the LCA—and confirm no administrative processing (Section 221(g)) gaps exist.",
        },
        {
          q: "Should I memorize my petitioner's LCA details word-for-word?",
          a: "Avoid sounding robotic, but know your job title, SOC specialty scope, annual base salary, petitioner headquarters, primary worksite city, and direct supervisor structure effortlessly.",
        },
        {
          q: "Is VisaPrepAI affiliated with USCIS, DOL, or U.S. Embassies?",
          a: "No. VisaPrepAI is strictly an independent AI interview communication practice tool and does not offer immigration legal representation or guarantee visa issuance.",
        },
      ]}
      relatedTracks={[
        {
          href: "/f1-visa",
          label: "US F-1 Student Visa AI Mock Interview",
          desc: "University fit, Form I-20 funding & 214(b) ties",
        },
        {
          href: "/b1-b2-visa",
          label: "B1/B2 Visitor Visa Interview Simulator",
          desc: "Business travel (B-1) & tourism (B-2) interview practice",
        },
        {
          href: "/job-interview/software-engineer",
          label: "Software Engineer STAR Job Interview",
          desc: "Rehearse technical & behavioral hiring panels alongside visa prep",
        },
      ]}
      relatedArticles={[
        {
          href: "/f1-visa-interview-questions",
          title: "25 US F-1 Student Visa Interview Questions & AI Scoring Rubric",
        },
        {
          href: "/blog/how-to-prepare-after-section-214b-us-visa-refusal",
          title: "Consular Spoken Consistency & Reapplication Checklist",
        },
      ]}
      disclaimerText="VisaPrepAI is an independent AI communication training platform and is not affiliated with USCIS, the U.S. Department of Labor, or the U.S. Department of State. Always consult a qualified immigration attorney for legal petition questions."
    />
  );
}
