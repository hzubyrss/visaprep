import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Australia Visa Interview Prep (500 & 600)",
  description:
    "Practice Australia Subclass 500 Genuine Student (GS) and Subclass 600 Visitor visa verification interviews with AI voice coaching and feedback.",
  path: "/visa-interview/australia",
  image: "/images/landing/australia-hero-bg.webp",
  imageAlt: "Applicant rehearsing Australia Subclass 500 Genuine Student and Subclass 600 Visitor visa questions",
});

export default function AustraliaVisaPage() {
  return (
    <VisaTrackLanding
      canonicalPath="/visa-interview/australia"
      heroVariant="editorial"
      floatingPrompt={{
        eyebrow: "Genuine Student (GS) Call",
        question: "How does this Australian degree support your career plan back home, and who funds your CoE?",
        metricLabel: "Home Affairs Focus",
        metricValue: "Subclass 500 GS • CoE & Living Funds",
        statusLabel: "AU Ready",
      }}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "Australia Visa" },
      ]}
      badge="Australia Subclass 500 GS & Subclass 600 Track"
      title="Australia Visa Interview Preparation (Subclass 500 & 600)"
      description="Prepare for Department of Home Affairs telephone verification interviews covering the Subclass 500 Genuine Student (GS) criteria, Confirmation of Enrolment (CoE) finances, and Subclass 600 Visitor return ties."
      primaryCta={{
        label: "Practice Australia Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/images/landing/australia-hero-bg.webp"
      imageAlt="Applicant rehearsing Australian Subclass 500 Genuine Student and Subclass 600 Visitor interview questions"
      imageBadge="Genuine Student (GS) & Visitor Prep"
      highlights={["Subclass 500 GS Criteria", "CoE & Living Funds Math", "Subclass 600 Visitor Ties"]}
      aeoSummaryTitle="How Australia Assesses Subclass 500 Genuine Student & Subclass 600 Visitor Calls"
      aeoDirectAnswer="Australia's Department of Home Affairs processes Subclass 500 Student and Subclass 600 Visitor applications digitally via ImmiAccount, but case officers regularly place unscheduled telephone verification calls to applicants, sponsors, or employers. Since March 2024, student applicants are assessed under the Genuine Student (GS) requirement—testing exact CRICOS course knowledge, CoE tuition and AUD $29,710 annual living-cost funding, study gaps, and concrete career outcomes in your home country."
      quickFacts={[
        { label: "Covered Australian Visas", value: "Subclass 500 (Student) & Subclass 600 (Visitor)" },
        { label: "Student Standard", value: "Genuine Student (GS) assessment (replaced GTE)" },
        { label: "Typical Format", value: "Unannounced Home Affairs telephone verification call" },
        { label: "Core Documents Tested", value: "CoE, OSHC, Written GS Answers, Bank/Sponsor Proof" },
        { label: "Practice Languages", value: "11 Live Languages + Spoken English Coaching" },
      ]}
      focusSectionTitle="Four Areas Tested in Australian Home Affairs Verification Calls"
      focusSectionSubtitle="Case officers compare your live spoken answers directly against the written GS responses and financial evidence uploaded to ImmiAccount."
      focusAreas={[
        {
          title: "CRICOS Course & Provider Comparison",
          detail:
            "Name your Australian university or VET provider, campus city, CRICOS course structure, core units, and why you chose it over domestic or alternative Australian providers.",
        },
        {
          title: "Written GS Statement Consistency",
          detail:
            "Keep your spoken explanation of academic progression, study or employment gaps, and family circumstances 100% aligned with your 150-word ImmiAccount GS answers.",
        },
        {
          title: "CoE Tuition, OSHC & Living Cost Math",
          detail:
            "State your exact annual tuition fee, prepaid CoE deposit, Overseas Student Health Cover (OSHC), AUD $29,710 living-expense benchmark, and sponsor income source without guessing.",
        },
        {
          title: "Subclass 600 Visitor Itinerary & Incentives to Return",
          detail:
            "For Tourist, Sponsored Family, or Business Visitor streams, explain your exact Australian travel dates, host relationship, approved employer leave, and ongoing home-country obligations.",
        },
      ]}
      qaSectionTitle="Sample Australia Subclass 500 & 600 Prompts: Weak vs. Strong Answers"
      answerComparisons={[
        {
          question: "Why did you choose this Australian university and course instead of studying a similar degree in your home country?",
          weakExample:
            "\"Australia is safe, offers post-study work rights, and my education consultant recommended Melbourne as a good city for international students.\"",
          strongApproach:
            "\"After completing my Bachelor of Civil Engineering and working two years on municipal drainage projects, I chose RMIT's Master of Engineering (Sustainable Infrastructure) for its applied urban water systems units and industry capstone—specializations not offered in local postgraduate programs.\"",
        },
        {
          question: "How are your tuition fees and living expenses in Australia funded, and who is your financial sponsor?",
          weakExample:
            "\"My father put money in a fixed deposit and once I arrive in Sydney I can cover my rent and second-year fees through part-time work.\"",
          strongApproach:
            "\"First-year tuition on my CoE is AUD $38,400, of which AUD $19,200 is already paid, plus AUD $1,450 for OSHC. The remaining tuition, AUD $29,710 annual living benchmark, and airfare are backed by AUD $74,000 in matured parental savings and my father's verified AUD $68,000 annual salary.\"",
        },
        {
          question: "For your Subclass 600 Visitor application, what is your itinerary in Australia and when do you return to work?",
          weakExample:
            "\"I am visiting my brother in Brisbane for a month or two depending on how things go, and my office knows I am travelling.\"",
          strongApproach:
            "\"I am travelling to Brisbane from November 8 to November 22 to attend my niece's first birthday and visit the Gold Coast with my brother's family. My employer approved 10 working days of paid leave, and I resume my Senior Pharmacist duties on November 24.\"",
        },
      ]}
      commonMistakes={[
        "Crediting an education agent for choosing your university or writing your Genuine Student (GS) answers.",
        "Implying you need Australian part-time work wages to pay your tuition or basic living expenses.",
        "Failing to recall unit names, campus location, total course duration, or CoE deposit figures during an unexpected phone check.",
        "Leaving study gaps or a sudden switch from a bachelor's field to an unrelated diploma unexplained.",
      ]}
      rubricDimensions={[
        {
          name: "Genuine Student Alignment",
          weightNote: "ImmiAccount Match",
          focus: "Checks whether spoken course rationale, gap history, and career plans match your written GS submission.",
        },
        {
          name: "Financial Capacity Clarity",
          weightNote: "CoE & Living Math",
          focus: "Evaluates accurate recall of CoE tuition, deposit paid, OSHC, living benchmark, and sponsor income.",
        },
        {
          name: "Home-Country Career ROI",
          weightNote: "Return Incentives",
          focus: "Reviews concrete target roles, employers, and economic or family ties outside Australia.",
        },
        {
          name: "Phone Verification Poise",
          weightNote: "Live Audio",
          focus: "Trains calm, unscripted English responses suited for unannounced telephone interviews.",
        },
      ]}
      faqHeading="Australia Subclass 500 & 600 Interview FAQs"
      faqs={[
        {
          q: "Does Australia conduct visa interviews for Subclass 500 and Subclass 600 applicants?",
          a: "Not every applicant is interviewed, but Department of Home Affairs case officers frequently conduct unscheduled telephone verification interviews—especially for Subclass 500 Student visas and high-scrutiny Subclass 600 Visitor applications—to verify course knowledge, funds, and genuine temporary or student intent.",
        },
        {
          q: "What is the Genuine Student (GS) requirement that replaced GTE?",
          a: "Effective March 23, 2024, Australia replaced the single 300-word Genuine Temporary Entrant (GTE) essay with targeted Genuine Student (GS) questions in ImmiAccount covering your current circumstances, why you chose your course and Australian provider, how completing the course benefits your career, and any prior study history.",
        },
        {
          q: "What financial numbers should I know before an Australian student visa call?",
          a: "Know your total annual tuition on your Confirmation of Enrolment (CoE), how much tuition deposit you already paid, your OSHC policy cost, the official annual living-cost figure (AUD $29,710 for a primary student), and your sponsor's exact occupation and verified annual income.",
        },
        {
          q: "Can Subclass 600 Tourist and Sponsored Family visitors practice on VisaPrepAI?",
          a: "Yes. Select Australia in the visa setup wizard and choose the Visitor track to rehearse travel dates, host invitation details, personal savings, employer leave verification, and family/employment ties anchoring your return.",
        },
        {
          q: "Can I practice in Urdu, Hindi, or Punjabi before rehearsing in English?",
          a: "Yes. VisaPrepAI supports 11 spoken languages so you can structure your financial and academic facts clearly first, then switch directly to English to match official Home Affairs call conditions.",
        },
        {
          q: "Is VisaPrepAI affiliated with the Australian Department of Home Affairs?",
          a: "No. VisaPrepAI is an independent educational AI interview simulator. We are not affiliated with the Australian Government or Department of Home Affairs, do not provide migration agent advice, and never guarantee visa outcomes.",
        },
      ]}
      relatedTracks={[
        {
          href: "/visa-interview/uk",
          label: "UK Student Route & Visitor Prep",
          desc: "CAS module fluency & UKVI credibility rehearsals",
        },
        {
          href: "/visa-interview/canada",
          label: "Canada Study Permit & TRV",
          desc: "DLI program progression, GIC & CBSA arrival prep",
        },
        {
          href: "/visa-interview/schengen",
          label: "Schengen Type C Short-Stay",
          desc: "European main-destination itinerary & leave checks",
        },
      ]}
      relatedArticles={[
        {
          href: "/blog/australia-genuine-student-gs-and-uk-pre-cas-interview-questions",
          title: "Australia Subclass 500 Genuine Student (GS) & UK Pre-CAS Interview Questions",
        },
        {
          href: "/blog/uk-student-route-credibility-interview-guide",
          title: "How Student Credibility Interviews Test Course & Funding Ownership",
        },
      ]}
      disclaimerText="VisaPrepAI is an independent AI communication practice tool and is not affiliated with the Australian Department of Home Affairs or MARA-registered migration agents. No legal advice or visa approval guarantee is provided."
    />
  );
}
