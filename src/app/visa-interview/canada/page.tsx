import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Canada Study & Visitor Visa Interview Prep",
  description:
    "Prepare for Canadian Study Permit verification calls, Visitor Visa (TRV) checks, and CBSA Port-of-Entry arrival questions with AI feedback.",
  path: "/visa-interview/canada",
  image: "/images/landing/canada-hero-bg.webp",
  imageAlt: "Applicant rehearsing Canadian Study Permit and Visitor Visa TRV questions",
});

export default function CanadaVisaPage() {
  return (
    <VisaTrackLanding
      canonicalPath="/visa-interview/canada"
      heroVariant="cinematic"
      floatingPrompt={{
        eyebrow: "IRCC & CBSA Prompt",
        question: "Why did you choose this Canadian DLI program, and how are your tuition and GIC funded?",
        metricLabel: "Canada Focus",
        metricValue: "LOA / SOP Alignment • CBSA Arrival",
        statusLabel: "IRCC Ready",
      }}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "Canada Visa" },
      ]}
      badge="Canada IRCC & CBSA Readiness Track"
      title="Canada Visa Interview Preparation (Study Permit, TRV & Border)"
      description="Practice clear, coherent oral explanations for IRCC Study Permit verification, Temporary Resident Visa (TRV) intent, and CBSA Port-of-Entry airport arrival questioning."
      primaryCta={{
        label: "Practice Canada Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Dcanada",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/images/landing/canada-hero-bg.webp"
      imageAlt="Applicant rehearsing Canadian Study Permit and Visitor Visa TRV questions on laptop"
      imageBadge="IRCC & CBSA Border Simulation"
      highlights={["DLI Study Rationale", "GIC & Proof of Funds", "CBSA Port-of-Entry Prep"]}
      aeoSummaryTitle="When Interviews Happen for Canadian Visas & Arrival Screening"
      aeoDirectAnswer="While Immigration, Refugees and Citizenship Canada (IRCC) processes many Study Permit and Temporary Resident Visa (TRV) applications via submitted files and biometrics, officers conduct targeted verification interviews when study progression, finances, or home ties require clarification—and every traveler arriving in Canada answers live CBSA Port-of-Entry oral screening questions before permit issuance."
      quickFacts={[
        { label: "Covered Canadian Flows", value: "Study Permit, TRV Visitor, CBSA Arrival" },
        { label: "Primary Supporting Docs", value: "LOA (DLI), SOP / Study Plan, GIC / Funds" },
        { label: "Typical Focus Areas", value: "Career progression, tuition funds & return ties" },
        { label: "Border Checkpoint", value: "CBSA Port-of-Entry oral screening upon landing" },
        {
          label: "Practice Access",
          value: "Mobile Browser Web App (Android & iOS — No Download Needed)",
        },
      ]}
      focusSectionTitle="Four Areas Tested in Canadian Study Permit, TRV & CBSA Screening"
      focusSectionSubtitle="Ensure every spoken date, college detail, and sponsor figure matches your submitted IRCC documents."
      focusAreas={[
        {
          title: "DLI Program Progression & SOP Alignment",
          detail:
            "Show how your Designated Learning Institution (DLI) diploma or degree clearly extends your past academic study or career rather than restarting unrelated basics.",
        },
        {
          title: "First-Year Tuition, GIC & Living Funds",
          detail:
            "Summarize paid tuition receipts, Guaranteed Investment Certificate (GIC) balance, family savings, and sponsor employment income cleanly.",
        },
        {
          title: "CBSA Port-of-Entry Airport Readiness",
          detail:
            "Handle rapid arrival questions calmly at Toronto Pearson, Vancouver, or Montreal border desks: address, host/residence, LOA start date, and funds.",
        },
        {
          title: "Temporary Intent & Home Obligations",
          detail:
            "Communicate credible post-study employment opportunities, family responsibilities, or employer leave timelines back home.",
        },
      ]}
      qaSectionTitle="Sample Canada & CBSA Questions: Weak vs. Strong Answers"
      answerComparisons={[
        {
          question: "Why did you pick this Canadian college program given your previous bachelor's degree?",
          weakExample:
            "\"Canada gives easy postgraduate opportunities and my agent said a general business diploma is good.\"",
          strongApproach:
            "\"With my B.Com in Finance and three years in audit operations, Seneca Polytechnic's Business Analytics graduate certificate builds practical SQL and forecasting depth needed in my sector at home.\"",
        },
        {
          question: "How are your first-year tuition and living expenses covered in Canada?",
          weakExample:
            "\"My uncle and parents combined some money in the bank and told me I can work part-time.\"",
          strongApproach:
            "\"I have paid my full CAD $18,400 first-year tuition to the college, funded a CAD $20,635 GIC, and provided parental income records showing steady annual earnings covering remaining living costs.\"",
        },
        {
          question: "Welcome to Canada—where will you stay tonight, and when does your semester start?",
          weakExample:
            "\"I'm still checking Airbnb options near downtown and my classes start sometime next month.\"",
          strongApproach:
            "\"I have confirmed residence at North Campus Hall, Toronto—my confirmation letter is in hand—and fall orientation starts September 3 before classes open September 8.\"",
        },
      ]}
      commonMistakes={[
        "Contradicting dates or program details stated in your submitted Statement of Purpose (SOP) / Study Plan.",
        "Relying on hypothetical Canadian part-time work wages instead of verified upfront funds.",
        "Being unable to answer CBSA arrival questions cleanly about housing, tuition receipt, or DLI address.",
        "Sounding unsure why you chose a particular college or province when asked directly.",
      ]}
      rubricDimensions={[
        {
          name: "SOP & LOA Consistency",
          weightNote: "File Match",
          focus: "Ensures spoken reasoning aligns with your Letter of Acceptance and study plan.",
        },
        {
          name: "Proof-of-Funds Clarity",
          weightNote: "GIC & Tuition",
          focus: "Measures smooth summary of paid receipts, GIC funds, and sponsor finances.",
        },
        {
          name: "CBSA Arrival Conciseness",
          weightNote: "Border Pace",
          focus: "Practiced short, accurate responses for airport immigration inspection counters.",
        },
        {
          name: "Return-Tie Credibility",
          weightNote: "Temporary Intent",
          focus: "Evaluates realistic career value and ongoing obligations in your home country.",
        },
      ]}
      faqHeading="Canada Visa & Port-of-Entry Preparation FAQs"
      faqs={[
        {
          q: "Do Canadian Study Permit or TRV applicants face oral interviews?",
          a: "Most IRCC applications are paperless, yet IRCC may request an interview to clarify genuine intent or finances—and every approved permit holder faces live CBSA Port-of-Entry oral questioning upon landing at a Canadian airport.",
        },
        {
          q: "What documents should my spoken answers match for Canada?",
          a: "Align smoothly with your Letter of Acceptance (LOA), tuition payment receipt, GIC certificate, Statement of Purpose (SOP), family sponsor income records, and confirmed housing reservation.",
        },
        {
          q: "What questions does CBSA ask when I land in Canada with a Study Permit approval?",
          a: "CBSA border officers routinely verify which DLI you attend, when classes begin, where you are staying, how much money you brought, and confirm your LOA and fee receipts match.",
        },
        {
          q: "Can TRV Tourist & Family Visit applicants use this simulator?",
          a: "Yes. You can configure VisaPrep for Canadian Temporary Resident Visa (TRV) tourism, family invitations, and business events focusing on visit length, itinerary, and return ties.",
        },
        {
          q: "Is VisaPrep affiliated with IRCC or the Canada Border Services Agency (CBSA)?",
          a: "No. VisaPrep is an independent educational AI voice simulator for practice only. Official decisions rest exclusively with IRCC and CBSA officers.",
        },
      ]}
      relatedTracks={[
        {
          href: "/f1-visa",
          label: "US F-1 Student Visa Prep",
          desc: "Rehearse U.S. Form I-20 & consular F-1 questions",
        },
        {
          href: "/visa-interview/uk",
          label: "UK Student Route Credibility",
          desc: "CAS module & maintenance funds interview prep",
        },
        {
          href: "/b1-b2-visa",
          label: "US B1/B2 Visitor Visa Prep",
          desc: "Visitor & business trip interview simulation",
        },
      ]}
      relatedArticles={[
        {
          href: "/blog/canada-study-permit-trv-interview-preparation",
          title: "Canada Study Permit & TRV Interview Preparation Guide",
        },
        {
          href: "/blog/uk-student-route-credibility-interview-guide",
          title: "UK vs Canada Student Credibility Interview Guide",
        },
      ]}
      disclaimerText="VisaPrep is an independent AI educational practice platform and is not affiliated with IRCC, CBSA, or the Government of Canada. Practicing interviews does not guarantee visa or border clearance."
    />
  );
}
