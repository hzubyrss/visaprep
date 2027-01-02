import type { Metadata } from "next";
import { VisaTrackLanding } from "@/components/VisaTrackLanding";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Schengen Visa Interview Practice (Type C)",
  description:
    "Prepare for Schengen Type C short-stay visa interviews and embassy verification calls. Practice main-destination itineraries, leave NOCs, and return ties.",
  path: "/visa-interview/schengen",
  image: "/images/landing/schengen-hero-bg.webp",
  imageAlt: "Traveler rehearsing Schengen Type C short-stay embassy interview questions",
});

export default function SchengenVisaPage() {
  return (
    <VisaTrackLanding
      canonicalPath="/visa-interview/schengen"
      heroVariant="cinematic"
      floatingPrompt={{
        eyebrow: "Schengen Type C Check",
        question: "Which country is your main destination, how many nights are booked, and when do you resume work?",
        metricLabel: "Consular Focus",
        metricValue: "Night Split • Leave NOC • 90/180 Rule",
        statusLabel: "Schengen Ready",
      }}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Visa Preparation", href: "/visa-interview" },
        { label: "Schengen Visa" },
      ]}
      badge="European Schengen Type C Short-Stay Track"
      title="Schengen Type C Visa Interview Preparation"
      description="Rehearse crisp spoken answers for European Schengen Type C short-stay tourism, family visit, and business trade-fair interviews—including embassy verification phone calls and VFS/consular desk checks."
      primaryCta={{
        label: "Practice Schengen Interview",
        href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      }}
      secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
      imageSrc="/images/landing/schengen-hero-bg.webp"
      imageAlt="Traveler rehearsing Schengen Type C short-stay visa questions in a quiet home study"
      imageBadge="29 Schengen States • Type C Prep"
      highlights={["Main-Destination Night Split", "Employer Leave NOC & Funds", "90/180-Day Short-Stay Rules"]}
      aeoSummaryTitle="How Schengen Embassies Verify Short-Stay Tourism & Business Applications"
      aeoDirectAnswer="Schengen member-state consulates (including Germany, France, Italy, Spain, the Netherlands, and Switzerland) evaluate Type C short-stay visas under the 90-days-in-any-180-day rule. Even when biometrics are collected through VFS Global, TLScontact, or BLS, consular officers regularly place telephone verification calls—or schedule in-person embassy interviews—to confirm your main-destination night count, hotel bookings, €30,000 travel medical insurance, daily budget math, and employer leave return dates."
      quickFacts={[
        { label: "Covered Area", value: "All 29 European Schengen Member States" },
        { label: "Visa Category", value: "Schengen Type C (Tourism, Business, Family Visit)" },
        { label: "Common Interview Trigger", value: "Consular phone verification or embassy desk review" },
        { label: "Core Document Match", value: "Day-by-Day Itinerary, Leave NOC, Bank & Insurance" },
        { label: "Practice Languages", value: "11 Live Languages (English, French, German & more)" },
      ]}
      focusSectionTitle="Four Areas Consular Officers Check in Schengen Type C Reviews"
      focusSectionSubtitle="Ensure you never get caught off guard by unannounced embassy verification calls or consular counter questions."
      focusAreas={[
        {
          title: "Main Destination & Night-by-Night City Order",
          detail:
            "State your first port of entry, exact number of nights in each Schengen country, hotel neighborhoods, inter-city rail/flight links, and exit flight without mixing dates.",
        },
        {
          title: "Employment NOC & Approved Leave Return Date",
          detail:
            "Explain your salaried role or registered business, monthly income, exact HR-approved vacation dates, and the day you resume work in your home country.",
        },
        {
          title: "Host Invitations & Trade-Fair Business Proof",
          detail:
            "For business or family visits, articulate your inviting company or host's formal guarantee (such as Germany's Verpflichtungserklärung or France's Attestation d'accueil) and meeting agenda.",
        },
        {
          title: "Daily Budget, Bank History & Travel Insurance",
          detail:
            "Walk clearly through liquid savings, steady salary credits (avoiding unexplained lump-sum deposits), prepaid bookings, and valid €30,000 Schengen medical insurance.",
        },
      ]}
      qaSectionTitle="Sample Schengen Embassy Prompts: Weak vs. Strong Responses"
      answerComparisons={[
        {
          question: "Which Schengen country is your main destination, and how many nights will you spend in each city?",
          weakExample:
            "\"My travel agent booked reservations for Paris, Belgium, and Germany; I need to check the printed itinerary to see how many days.\"",
          strongApproach:
            "\"France is my main destination—I land in Paris on June 4 for 5 nights, take Eurostar to Brussels for 2 nights, and spend 2 nights in Amsterdam before flying home from Schiphol on June 13.\"",
        },
        {
          question: "What do you do for work, and does your employer know you are away for ten days?",
          weakExample:
            "\"I manage client projects online so I can keep working on my laptop from Europe while sightseeing.\"",
          strongApproach:
            "\"I am a Supply Chain Analyst at Meridian Foods with three years of tenure. HR approved 8 working days of paid annual leave, and my signed Leave NOC confirms I report back to our Lahore office on June 15.\"",
        },
        {
          question: "You are attending a trade fair in Munich—who invited you, and who covers the trip cost?",
          weakExample:
            "\"A German supplier sent an invitation email so I want to look at their machines and maybe visit cousins in Frankfurt.\"",
          strongApproach:
            "\"Our company is an industrial packaging distributor, and Bavarian PackTech GmbH invited me to attend Achema trade meetings from September 14 to 18. My employer is funding flights, 4 nights at Motel One Munich, and €140 daily per diem.\"",
        },
      ]}
      commonMistakes={[
        "Not knowing the exact cities, hotels, or night counts submitted on your own Schengen itinerary.",
        "Applying at an embassy that is NOT your longest-stay main destination (or first entry when nights are equal).",
        "Suggesting you will work remotely on a Schengen Type C tourist visa without authorization.",
        "Showing sudden unexplained cash deposits on bank statements right before filing.",
      ]}
      rubricDimensions={[
        {
          name: "Itinerary Precision",
          weightNote: "Main State Rule",
          focus: "Verifies exact entry country, nights split per state, and matching flight/hotel timeline.",
        },
        {
          name: "Sponsorship & Leave Clarity",
          weightNote: "Employment NOC",
          focus: "Checks clean explanations of approved leave, salary credits, and corporate/host invitations.",
        },
        {
          name: "Financial & Insurance Readiness",
          weightNote: "Short-Stay Proof",
          focus: "Evaluates realistic daily Euro budget math and valid travel medical coverage awareness.",
        },
        {
          name: "Verification Call Composure",
          weightNote: "Live Audio",
          focus: "Rehearses concise, calm spoken responses suitable for unannounced embassy phone checks.",
        },
      ]}
      faqHeading="Schengen Type C Visa Interview FAQs"
      faqs={[
        {
          q: "Do Schengen embassies conduct face-to-face or phone interviews?",
          a: "Many Schengen Type C applications are decided from biometrics and paper files submitted at VFS Global, TLScontact, or BLS, yet consulates routinely place unexpected verification calls—or call applicants in for brief counter interviews—to test itinerary ownership, funding, and return employment.",
        },
        {
          q: "What is the Schengen Main Destination rule interviewers check?",
          a: "Under the EU Visa Code, you must apply to the consulate of the Schengen country where you will spend the most nights. Only if you spend an equal number of nights in two countries do you apply to the country of first entry.",
        },
        {
          q: "What questions are asked for Schengen business or trade-fair visas?",
          a: "Officers verify your role at your current company, prior business dealings or correspondence with the European host firm, exact trade-fair or meeting dates, who pays travel expenses, and why your physical attendance is needed.",
        },
        {
          q: "Can I practice in French, German, Spanish, Urdu, or Hindi?",
          a: "Yes. VisaPrepAI supports 11 live spoken languages—including English, French, German, Spanish, Urdu, Hindi, and Arabic—so you can rehearse in the exact language of your consular appointment.",
        },
        {
          q: "Is VisaPrepAI affiliated with VFS Global, TLScontact, or any Schengen embassy?",
          a: "No. VisaPrepAI is strictly an independent AI communication simulator for educational preparation and has no affiliation with any European Union institution, consulate, or visa application center.",
        },
      ]}
      relatedTracks={[
        {
          href: "/visa-interview/australia",
          label: "Australia Visa Prep (500 & 600)",
          desc: "Genuine Student (GS) & Visitor phone checks",
        },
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
      ]}
      relatedArticles={[
        {
          href: "/blog/us-b1-b2-visa-interview-questions-and-sample-answers",
          title: "Answering Short-Stay Visitor Itinerary & Sponsorship Questions",
        },
        {
          href: "/blog/canada-study-permit-trv-interview-preparation",
          title: "Structuring Temporary Stay & Return-Tie Explanations Clearly",
        },
      ]}
      disclaimerText="VisaPrepAI is an independent AI communication practice tool and is not affiliated with VFS Global, TLScontact, BLS International, or any Schengen member-state embassy. We provide no legal advice or visa guarantees."
    />
  );
}
