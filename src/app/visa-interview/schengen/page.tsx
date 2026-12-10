import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";

export const metadata: Metadata = {
  title: "Schengen & Australia Visa Interview Prep — Type C & Subclass 500/600",
  description:
    "Prepare for Schengen Type C short-stay, embassy verification calls, and Australian Subclass 600/500 Genuine Student & Visitor interviews out loud with instant AI feedback.",
  alternates: { canonical: "/visa-interview/schengen" },
};

export default function SchengenVisaPage() {
  return (
    <VisaTrackLanding
      canonicalPath="/visa-interview/schengen"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "Schengen & Australia" },
      ]}
      badge="Schengen Type C & Australia GTE Track"
      title="Schengen & Australia Visa Interview Preparation"
      description="Rehearse crisp spoken answers for European Schengen Type C short-stay business or tourism reviews, embassy verification phone calls, and Australian Genuine Student / Visitor checks."
      primaryCta={{
        label: "Start Free Embassy Practice",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/hero/practice-schengen-visa.webp"
      imageAlt="Traveler rehearsing Schengen Type C and Australian visa questions in a quiet home study"
      imageBadge="Itinerary & Genuine Stay Focus"
      highlights={["Schengen Type C Itinerary", "Employer Leave & Funds", "Genuine Temporary Stay"]}
      aeoSummaryTitle="How Schengen Embassies & Australian Officers Assess Short-Stay & Student Intent"
      aeoDirectAnswer="Schengen Type C embassies (France, Germany, Italy, Spain, Netherlands) and Australia's Department of Home Affairs rely heavily on verified itinerary, sponsorship, and Genuine Temporary Entrant / Genuine Student reasoning. While many reviews are file-based, embassies frequently conduct telephone verification calls or desk interviews to test exact multi-city hotel bookings, daily cost math, employer leave letters, and return ties."
      quickFacts={[
        { label: "Covered Destinations", value: "29 Schengen States + Australia" },
        { label: "Visa Types Supported", value: "Schengen Type C (Tourism/Business), AU 600 & 500" },
        { label: "Common Interview Trigger", value: "Embassy verification calls or VFS/desk checks" },
        { label: "Core Document Match", value: "Flight/Hotel Itinerary, Sponsor Letter, Leave NOC" },
        { label: "Practice Languages", value: "11 Live Languages + English Coaching" },
      ]}
      focusSectionTitle="Four Areas Checked Across Schengen & Australia Applications"
      focusSectionSubtitle="Ensure you never get caught off guard by unannounced embassy verification calls or desk questions."
      focusAreas={[
        {
          title: "Schengen Multi-City Order & Main Destination",
          detail:
            "State your exact entry airport, number of nights per Schengen member state, hotel locations, and exit flight without mixing dates.",
        },
        {
          title: "Employment NOC & Leave Return Guarantee",
          detail:
            "Explain your salaried position or business ownership, exact approved leave dates, and when work responsibilities resume at home.",
        },
        {
          title: "Australia Genuine Student & Subclass 600 Logic",
          detail:
            "For Australia, clearly articulate why your chosen Australian course or tourist trip fits your current background and economic ties home.",
        },
        {
          title: "Daily Budget, Bank Savings & Invitations",
          detail:
            "Walk clearly through bank statement savings, monthly income, corporate trade-fair invitations, or relative sponsorship details.",
        },
      ]}
      qaSectionTitle="Sample Schengen & Australia Prompts: Weak vs. Strong Responses"
      answerComparisons={[
        {
          question: "Which Schengen country is your main destination, and how many nights will you spend in each city?",
          weakExample:
            "\"My travel agent booked some dummy tickets to Paris and Germany; I have to check the printout to tell you.\"",
          strongApproach:
            "\"France is my primary destination—I arrive in Paris on June 4 for 5 nights, take the train to Brussels for 2 nights, and finish with 2 nights in Amsterdam before flying home June 13.\"",
        },
        {
          question: "What do you do for work, and does your employer know you are away for two weeks?",
          weakExample:
            "\"I manage projects online so I can work from Europe too while touring around.\"",
          strongApproach:
            "\"I am a Supply Chain Analyst at Meridian Foods with three years of service. HR approved 10 business days of annual vacation, and my Leave NOC confirms I resume office duties July 1.\"",
        },
        {
          question: "For Australia Subclass 500/600, why travel or study in Australia now, and what ensures return?",
          weakExample:
            "\"Australia has high wages and my friend lives in Sydney so I'll see what happens afterward.\"",
          strongApproach:
            "\"I am visiting Melbourne for 10 days during our company's quiet season to attend my sister's graduation ceremony and return immediately afterward for my ongoing management role and family commitments.\"",
        },
      ]}
      commonMistakes={[
        "Not knowing the cities, hotels, or dates booked on your own Schengen application itinerary.",
        "Suggesting you plan to work remotely on a short-stay tourist visa without authorization.",
        "Applying through an embassy that is NOT your longest-stay Schengen main destination.",
        "Mixing up sponsor relationship details or recent deposits shown on submitted bank statements.",
      ]}
      rubricDimensions={[
        {
          name: "Itinerary Precision",
          weightNote: "Main State Rule",
          focus: "Verifies exact entry country, nights split, and matching flight/hotel timeline.",
        },
        {
          name: "Sponsorship & Leave Clarity",
          weightNote: "Employment NOC",
          focus: "Checks clean explanations of approved leave, salary, and corporate/host letters.",
        },
        {
          name: "Genuine Intent Logic",
          weightNote: "GTE / GS",
          focus: "Evaluates realistic study progression or temporary tourism motivation.",
        },
        {
          name: "Verification Call Composure",
          weightNote: "Live Audio",
          focus: "Rehearses concise, calm spoken responses suitable for embassy phone checks.",
        },
      ]}
      faqHeading="Schengen & Australia Visa Interview FAQs"
      faqs={[
        {
          q: "Do Schengen embassies conduct face-to-face or phone interviews?",
          a: "Many Schengen applications are evaluated on submitted biometrics and travel files, yet embassies routinely place unexpected verification calls—or request brief in-person interviews—to confirm itinerary knowledge, sponsorship, and return employment.",
        },
        {
          q: "What is the Schengen Main Destination rule interviewers check?",
          a: "Applicants must apply at the embassy of the Schengen member state where they spend the most nights (or first entry port if nights are equal). Knowing your exact city order prevents avoidable inconsistencies.",
        },
        {
          q: "How can I prepare for Australian Genuine Student or Subclass 600 checks?",
          a: "Focus clearly on why the Australian program or short-term visit makes sense relative to your academic history, home-country career value, and family/employment obligations returning home.",
        },
        {
          q: "Can I practice in languages besides English before embassy day?",
          a: "Yes. VisaPrep lets you rehearse across 11 live languages (including English, French, German, Spanish, Urdu, Hindi, and Arabic) with synced desktop web and Android access.",
        },
        {
          q: "Is VisaPrep affiliated with any Schengen member embassy or Australian Home Affairs?",
          a: "No. VisaPrep is strictly an independent AI communication simulator for educational preparation and makes no official visa predictions.",
        },
      ]}
      relatedTracks={[
        {
          href: "/visa-interview/uk",
          label: "UK Visa Interview Prep",
          desc: "Student Route credibility & Standard Visitor",
        },
        {
          href: "/visa-interview/usa/b1-b2",
          label: "US B1/B2 Visitor Visa Prep",
          desc: "Consular tourism & business travel prep",
        },
        {
          href: "/visa-interview/canada",
          label: "Canada Visa Preparation",
          desc: "IRCC Study Permit, TRV & CBSA border prep",
        },
      ]}
      relatedArticles={[
        {
          href: "/blog/us-b1-b2-visa-interview-questions-and-sample-answers",
          title: "Answering Short-Stay Visitor Itinerary & Sponsorship Questions",
        },
        {
          href: "/blog/canada-study-permit-trv-interview-preparation",
          title: "Preparing Genuine Temporary Stay & Study Explanations",
        },
      ]}
      disclaimerText="VisaPrep is an independent AI communication practice tool and is not affiliated with VFS Global, TLScontact, any Schengen member state embassy, or the Australian Department of Home Affairs. We provide no legal advice or visa guarantees."
    />
  );
}
