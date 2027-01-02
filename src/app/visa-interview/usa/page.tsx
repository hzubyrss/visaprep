import type { Metadata } from "next";
import { LandingPageBuilder } from "@/components/landing/LandingPageBuilder";
import type { LandingPageConfig } from "@/components/landing/types";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "US Visa Interview Preparation with AI (B1/B2, F-1, J-1 & H-1B)",
  description:
    "Prepare for U.S. Embassy consular interviews across B1/B2 Visitor, F-1 Student, J-1 Exchange, and H-1B work visas with realistic AI voice follow-ups and DS-160 alignment feedback.",
  path: "/visa-interview/usa",
  image: "/images/landing/usa-hero-bg.webp",
  imageAlt:
    "International applicant rehearsing U.S. Embassy consular visa interview answers out loud on VisaPrepAI",
});

const USA_LANDING_CONFIG: LandingPageConfig = {
  canonicalPath: "/visa-interview/usa",
  serviceName: "US Visa Interview Preparation with AI (B1/B2, F-1, J-1 & Work)",
  serviceDescription:
    "Rehearse brief, accurate U.S. Embassy consular conversations out loud before standing at the window. Practice aligning your spoken story smoothly with your DS-160, Form I-20, DS-2019, or Form I-797.",
  serviceType: "AI US Visa Interview Practice Simulator",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Visa Preparation", href: "/visa-interview" },
    { label: "United States Visas" },
  ],
  hero: {
    variant: "cinematic",
    badge: "U.S. Consular Oral Interview Tracks • B1/B2, F-1, J-1 & H-1B",
    title: "Walk Up to the U.S. Consular Window Ready to Answer Clearly",
    description:
      "Most U.S. Embassy interviews last just 90 seconds to 3 minutes. Practice realistic, voice-based consular follow-ups out loud—aligned with your DS-160, Form I-20, or employer petition—so your answers stay calm, concise, and contradiction-free.",
    primaryCta: {
      label: "Start Free US Interview",
      href: "/login?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "usa_hero_primary",
    },
    secondaryCta: {
      label: "Watch Live Demo",
      href: "/demo",
      location: "usa_hero_demo",
    },
    benefits: [
      "B1/B2, F-1, J-1 & H-1B tracks",
      "Real 90-second consular pacing",
      "DS-160 consistency & rubric feedback",
    ],
    imageSrc: "/images/landing/usa-hero-bg.webp",
    imageAlt:
      "International professional practicing spoken U.S. visa interview answers calmly in front of a laptop overlooking Manhattan skyline",
    imageBadge: "Live AI Consular Simulator",
    floatingPrompt: {
      eyebrow: "Simulated Consular Officer Prompt",
      question:
        "What is the exact purpose of your trip to the United States, and who is funding your stay?",
      metricLabel: "Instant Coaching Focus",
      metricValue: "DS-160 Alignment • 2–3 Sentence Pacing",
      statusLabel: "Voice Ready",
    },
  },
  sectionOrder: [
    "trust",
    "subTracks",
    "editorialIntro",
    "howItWorks",
    "interactiveAnswerLab",
    "productShowcase",
    "benefits",
    "educationalDeepDive",
    "faq",
    "finalCta",
  ],
  trustItems: [
    {
      eyebrow: "Consular Pacing",
      title: "90s – 3.5 Min Window Rhythm",
      detail: "Trained for brief, direct embassy exchanges instead of long generic Q&As.",
      icon: "clock",
    },
    {
      eyebrow: "Voice-First Practice",
      title: "Live Adaptive Follow-Ups",
      detail: "Speak naturally with an AI officer that probes vague answers in real time.",
      icon: "mic",
    },
    {
      eyebrow: "Global Accessibility",
      title: "11 Supported Voice Languages",
      detail: "Organize answers in Urdu, Hindi, Arabic, Spanish & more—or rehearse in English.",
      icon: "languages",
    },
    {
      eyebrow: "Structured Coaching",
      title: "4-Pillar Readiness Rubric",
      detail: "Instant scoring across DS-160 match, conciseness, follow-up depth, and delivery.",
      icon: "chart",
    },
  ],
  subTracks: {
    eyebrow: "Choose Your U.S. Non-Immigrant Track",
    title: "Dedicated Preparation for Every Major U.S. Visa Category",
    subtitle:
      "Each U.S. visa letter carries distinct adjudication priorities. Pick the dedicated simulator configured for your exact forms and officer questioning style.",
    items: [
      {
        code: "B1/B2",
        title: "US B1/B2 Visitor Visa Interview",
        desc: "Tourism, parents visiting family, medical travel, and business conferences. Focused on crisp itinerary clarity, self-funding or host honesty, and Section 214(b) home ties.",
        href: "/b1-b2-visa",
        formsNote: "DS-160 • Itinerary & Ties",
        ctaLabel: "Explore B1/B2 Simulator",
      },
      {
        code: "F-1",
        title: "US F-1 Student Visa Interview",
        desc: "University admissions rationale, curriculum and major progression, exact Form I-20 tuition and sponsor math, and credible post-study home-country career plans.",
        href: "/f1-visa",
        formsNote: "DS-160 • Form I-20 / SEVIS",
        ctaLabel: "Explore F-1 Simulator",
      },
      {
        code: "J-1",
        title: "US J-1 Exchange Visitor Visa",
        desc: "Research scholars, interns, cultural exchange participants, and short-term academics. Practice articulating sponsor program goals, DS-2019 dates, and home return commitments.",
        href: "/login?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
        formsNote: "DS-160 • Form DS-2019",
        ctaLabel: "Start J-1 Practice",
      },
      {
        code: "C1/D",
        title: "USA C1/D Crewmember & Transit Visa",
        desc: "Commercial airline flight/cabin crew, cruise ship staff, merchant seafarers, and C-1 international transit. Covers U.S. joining port, Letter of Guarantee, 29-day transit compliance, and home ties.",
        href: "/login?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa%26visa%3Dc1-d",
        formsNote: "DS-160 • Contract & Seaman Book",
        ctaLabel: "Start C1/D Practice",
      },
      {
        code: "H-1B / L-1",
        title: "US Employment & Petition Visas",
        desc: "Specialty occupation duties explained in plain English, petitioner employer supervision, client-site clarity, LCA wage/worksite alignment, and credential fit.",
        href: "/h1b-visa",
        formsNote: "DS-160 • Form I-797 / LCA",
        ctaLabel: "Explore H-1B Simulator",
      },
    ],
  },
  editorialIntro: {
    eyebrow: "Understanding U.S. Embassy Dynamics",
    title: "Why Short Consular Interviews Reward Preparation Over Memorized Scripts",
    lead: "U.S. non-immigrant visa interviews (B1/B2, F-1, J-1, H-1B/L-1) center on rapid, face-to-face verification at the consular window—often deciding key impressions within the first two questions.",
    paragraphs: [
      "Before you even speak, the consular officer already sees your submitted DS-160 electronic application on screen. Officers do not want to hear a rehearsed 60-second monologue or read through folders of unsolicited documents; they use direct, conversational follow-up questions to verify your purpose of travel, financial clarity, academic or job credentials, and honest ties to your home country.",
      "Practicing silently in your head feels very different from speaking aloud under a ticking clock. Rehearsing out loud with VisaPrepAI exposes hesitation, contradictory dates, and over-explained answers days before your embassy appointment.",
    ],
    imageSrc: "/images/landing/usa-embassy-prep-editorial.webp",
    imageAlt:
      "Applicant organizing DS-160 notes beside laptop and headphones in a bright study room before a U.S. visa interview",
    imageCaption:
      "Aligning your spoken timeline with your DS-160, Form I-20, or petition details eliminates avoidable hesitation at the consular window.",
    imagePosition: "left",
    quickFacts: [
      { label: "Supported US Tracks", value: "B1/B2, F-1, J-1 Exchange, H-1B / L-1" },
      { label: "Typical Consular Time", value: "90 seconds – 3.5 minutes" },
      { label: "Form Alignment Base", value: "DS-160 / I-20 / DS-2019 / I-797" },
      { label: "Ideal Spoken Length", value: "Calm, direct 2–3 sentences per prompt" },
    ],
  },
  howItWorks: {
    eyebrow: "How VisaPrepAI Works",
    title: "From Profile Setup to Consular Readiness in Four Clear Steps",
    subtitle:
      "Click each step below to preview the exact VisaPrepAI workspace—no password friction, no sensitive passport numbers required.",
    cta: {
      label: "Try It Free Now",
      href: "/login?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "usa_how_it_works_cta",
    },
    steps: [
      {
        stepNumber: "01",
        shortTitle: "Select Visa & Profile",
        title: "Select Your U.S. Visa Track & Preparation Details",
        description:
          "Pick B1/B2, F-1, J-1, or H-1B/L-1 and tap in your travel purpose, funding type, home country, and preferred voice language—without ever entering passport or bank numbers.",
        durationNote: "~60 seconds",
        bullets: [
          "Privacy-first tap setup—zero sensitive ID numbers requested",
          "Tailors officer questions to your exact visa letter & sponsor setup",
        ],
        screenshotSrc: "/media/screenshots/visaprep-setup-hi.webp",
        screenshotAlt: "VisaPrepAI guided U.S. visa track and profile setup wizard",
      },
      {
        stepNumber: "02",
        shortTitle: "Live Voice Interview",
        title: "Speak Out Loud With an Adaptive AI Consular Officer",
        description:
          "Answer realistic embassy prompts by voice at true consular pacing. If an answer sounds vague or leaves a gap, the AI officer immediately asks a targeted follow-up question.",
        durationNote: "3–8 min session",
        bullets: [
          "Natural hands-free voice conversation on Desktop or Mobile Browser Web App (Android & iOS — No Download Needed)",
          "Simulates skeptical clarification probes on funding & ties",
        ],
        screenshotSrc: "/media/screenshots/visaprep-interview-room.webp",
        screenshotAlt: "VisaPrepAI live voice mock interview room simulating a U.S. consular officer",
      },
      {
        stepNumber: "03",
        shortTitle: "Readiness Report",
        title: "Inspect Your 4-Pillar Rubric & Improved Answer Phrasing",
        description:
          "Review your transcript immediately after the call with scores for DS-160 alignment, answer conciseness, follow-up resilience, and delivery—plus exact stronger ways to phrase weak spots.",
        durationNote: "Instant report",
        bullets: [
          "Flags contradictions, rambling, and memorized stiffness",
          "Re-practice weak questions right away to measure progress",
        ],
        screenshotSrc: "/media/screenshots/visaprep-report.webp",
        screenshotAlt: "VisaPrepAI structured post-interview readiness rubric and coaching report",
      },
    ],
  },
  interactiveAnswerLab: {
    eyebrow: "Interactive Consular Answer Lab",
    title: "Compare Weak vs. Strong U.S. Visa Answers Before Interview Day",
    subtitle:
      "Select a high-frequency U.S. consular prompt below to see why vague phrasing triggers follow-up skepticism—and how a crisp 2-to-3 sentence structure lands cleanly.",
    practiceCta: {
      label: "Practice These Prompts by Voice",
      href: "/login?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "usa_answer_lab_cta",
    },
    scenarios: [
      {
        id: "purpose",
        category: "Travel Purpose",
        question: "Why are you traveling to the United States right now?",
        officerContext:
          "Almost every U.S. interview opens here. Officers test whether your spoken intent matches your exact visa class and DS-160 immediately.",
        weakAnswer:
          "\"Just to look around, maybe visit some relatives or check out universities and work opportunities if things turn out nicely over there.\"",
        weakIssue:
          "Mixes tourism, study, and work intentions—creating immediate red flags under Section 214(b) and contradicting a single non-immigrant visa category.",
        strongAnswer:
          "\"I am traveling to Chicago and Boston for 12 days from October 8 to October 20 on approved company leave to attend the Midwest Supply Chain Conference and visit my cousin's family over the weekend.\"",
        whyItWorks:
          "Leads immediately with exact category purpose, specific cities, confirmed dates, and approved employment leave—leaving zero ambiguity.",
        idealPacing: "10–15 seconds",
      },
      {
        id: "funding",
        category: "Trip & Tuition Funding",
        question: "How is your trip, degree, or transition funded?",
        officerContext:
          "Whether B1/B2, F-1, or J-1, officers quickly probe whether you genuinely understand the financial math behind your application.",
        weakAnswer:
          "\"Someone in my family is taking care of everything and we have plenty of money in the bank, so I didn't check the exact budget details.\"",
        weakIssue:
          "Vague sponsor claims and not knowing your own Form I-20 cost or trip budget make applications appear coached or financially unverified.",
        strongAnswer:
          "\"My first-year Form I-20 cost is $42,600. A $10,000 merit scholarship reduces tuition, and my father—who earns $88,000 annually running a pharmaceutical distribution company—is funding the remaining $32,600 from liquid family savings.\"",
        whyItWorks:
          "States concrete totals, exact sponsor identity, occupation, and verifiable income cleanly in two factual sentences.",
        idealPacing: "15–20 seconds",
      },
      {
        id: "travel-history",
        category: "Travel History & DS-160",
        question: "Have you visited the United States or other countries before?",
        officerContext:
          "Officers compare your spoken travel history straight against your DS-160 entry records and prior visa stamps.",
        weakAnswer:
          "\"Maybe a few years ago I traveled somewhere with friends or family, I don't quite remember which country or how long we stayed.\"",
        weakIssue:
          "Hesitation or omitting countries already declared on your DS-160 creates avoidable credibility friction during a 2-minute window.",
        strongAnswer:
          "\"This is my first trip to the United States. Over the past four years I visited the UAE twice for 7-day trade expos and spent 10 days in Turkey on vacation with my spouse, returning on schedule each time.\"",
        whyItWorks:
          "Directly answers the U.S. history part first, summarizes recent international trips accurately, and reinforces a clean return track record.",
        idealPacing: "12–16 seconds",
      },
      {
        id: "home-ties",
        category: "Section 214(b) Home Ties",
        question: "What ties bring you back to your home country after this visit or degree?",
        officerContext:
          "Under INA Section 214(b), B1/B2 and F-1 applicants must demonstrate compelling economic, professional, or family reasons to depart on time.",
        weakAnswer:
          "\"I love my country very much, my whole family lives here, and I promise I would never overstay my visa.\"",
        weakIssue:
          "Emotional promises carry little weight without concrete job continuity, business responsibilities, academic commitments, or clear career ROI at home.",
        strongAnswer:
          "\"I have worked as a Senior Financial Controller in Lahore for six years and am scheduled to return on November 4 for our Q4 external audit; my spouse, two school-aged children, and our family home remain here while I travel.\"",
        whyItWorks:
          "Anchors return intent in specific, verifiable employment tenure, scheduled duties, and ongoing family responsibilities.",
        idealPacing: "14–18 seconds",
      },
    ],
  },
  productShowcase: {
    eyebrow: "Inside the VisaPrepAI Experience",
    title: "Built for Realistic Spoken Practice—Desktop & Mobile Browser Web App",
    subtitle:
      "Inspect actual product screens from the VisaPrepAI simulator. Every session adapts to your visa category, tracks answer clarity over repeat runs, and helps you refine weak spots before appointment morning.",
    highlights: [
      "Realistic AI consular voices with adaptive follow-up questioning",
      "Instant transcripts, consistency checks & personalized coaching tips",
      "Practice in all 11 supported languages (English, Urdu, Hindi, Arabic, Punjabi & more)",
      "Mobile Browser Web App (Android & iOS — No Download Needed)",
    ],
    screens: [
      {
        id: "readiness-report",
        label: "Readiness Rubric",
        title: "Structured Feedback & Risk Flags",
        caption:
          "Every completed mock interview scores profile consistency, conciseness, follow-up depth, and spoken delivery with concrete rewrites.",
        src: "/media/screenshots/visaprep-report.webp",
        alt: "VisaPrepAI readiness score report and improvement suggestions",
      },
      {
        id: "setup-wizard",
        label: "Guided Setup",
        title: "Tailored U.S. Track & Profile Configuration",
        caption:
          "Choose B1/B2, F-1, J-1, or H-1B/L-1, set your language, and reuse your saved preparation profile across multiple practice sessions.",
        src: "/media/screenshots/visaprep-setup-hi.webp",
        alt: "VisaPrepAI guided country and visa setup wizard",
      },
      {
        id: "voice-room",
        label: "Live Voice Room",
        title: "Hands-Free Consular Voice Simulator",
        caption:
          "Practice speaking out loud with live microphone monitoring, realistic consular pacing, and dynamic follow-up questions.",
        src: "/media/screenshots/visaprep-interview-room.webp",
        alt: "VisaPrepAI live voice interview screen",
      },
    ],
    primaryCta: {
      label: "Start Practicing Free",
      href: "/login?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "usa_product_showcase_primary",
    },
    secondaryCta: {
      label: "View Pricing & Packs",
      href: "/pricing",
      location: "usa_product_showcase_pricing",
    },
  },
  benefits: {
    eyebrow: "What Officers Evaluate",
    title: "Four Consular Principles Shared Across Every U.S. Visa",
    subtitle:
      "Regardless of whether you apply for B1/B2, F-1, J-1, or H-1B, crisp oral precision makes every brief embassy exchange smoother.",
    featured: {
      badge: "Why Spoken Rehearsal Matters",
      title: "Turn Nervous Rambling Into Calm, Two-Sentence Clarity",
      description:
        "Reading blog posts alone cannot train your voice under pressure. VisaPrepAI puts you in a realistic spoken exchange so your real facts come out naturally—even when an officer interrupts or reframes a question.",
      bullets: [
        "Instant feedback after every live practice session",
        "Zero memorized script stiffness—adapts to how you naturally speak",
        "Progress tracking across repeat rehearsals before appointment day",
      ],
      cta: {
        label: "Launch a US Mock Interview",
        href: "/login?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
        location: "usa_benefits_cta",
      },
    },
    principles: [
      {
        number: "01",
        title: "Lead With the Direct Answer",
        detail:
          "Answer the officer's exact question in sentence one, then add one concrete supporting fact before pausing naturally for the next prompt.",
      },
      {
        number: "02",
        title: "Zero DS-160 Contradictions",
        detail:
          "Keep travel dates, sponsor income, university details, job tenure, and prior international trips 100% consistent with your submitted form.",
      },
      {
        number: "03",
        title: "Natural Conversation Over Memorized Scripts",
        detail:
          "Respond flexibly when officers rephrase familiar questions instead of reciting identical pre-written paragraphs that sound rehearsed.",
      },
      {
        number: "04",
        title: "Composure During Rapid Follow-Ups",
        detail:
          "Stay polite, concise, and factual even when officers ask skeptical clarification questions quickly at a busy consular window.",
      },
    ],
  },
  educationalDeepDive: {
    eyebrow: "U.S. Consular Preparation Guide",
    title: "Document Alignment, Common Pitfalls & AI Scoring Rubric",
    subtitle:
      "Know which forms officers cross-check during your spoken interview and which avoidable mistakes VisaPrepAI catches before your embassy date.",
    documentMatrixTitle: "U.S. Visa Document-to-Speech Alignment Matrix",
    documentMatrix: [
      {
        visaTrack: "B1/B2 Visitor (Tourism & Business)",
        primaryForms: "DS-160",
        spokenAlignmentFocus:
          "Exact trip cities & dates, employer/business tenure, approved leave, trip budget payer, and U.S. host details (if visiting family).",
        typicalDuration: "90 sec – 3 min",
      },
      {
        visaTrack: "F-1 Academic Student",
        primaryForms: "DS-160 • Form I-20 • SEVIS",
        spokenAlignmentFocus:
          "Specific university & course rationale, first-year I-20 cost vs. scholarship/loan/sponsor income, and post-graduation home career plan.",
        typicalDuration: "2 – 4 min",
      },
      {
        visaTrack: "J-1 Exchange Visitor",
        primaryForms: "DS-160 • Form DS-2019",
        spokenAlignmentFocus:
          "Program sponsor organization, research/internship training scope, funding source, and return obligations after exchange completion.",
        typicalDuration: "2 – 3.5 min",
      },
      {
        visaTrack: "C1/D Crewmember & Transit",
        primaryForms: "DS-160 • Crew Contract • Seaman Book",
        spokenAlignmentFocus:
          "Vessel or flight assignment, U.S. joining port/airport, 29-day transit limit compliance, company repatriation coverage, and return commitments.",
        typicalDuration: "90 sec – 3 min",
      },
      {
        visaTrack: "H-1B / L-1 Employment",
        primaryForms: "DS-160 • I-797 • LCA / I-129",
        spokenAlignmentFocus:
          "Specialty occupation technical duties, direct petitioner employer supervision, LCA salary & worksite city, and degree/credential fit.",
        typicalDuration: "2 – 4 min",
      },
    ],
    mistakesTitle: "Mistakes This Simulation Catches Early",
    commonMistakes: [
      {
        mistake: "Hesitating on basic figures already printed on your DS-160, Form I-20, or employer letter.",
        fix: "Review exact dates, tuition/salary figures, and sponsor occupations once before speaking so numbers come out effortlessly.",
      },
      {
        mistake: "Offering contradictory timelines across family members, U.S. hosts, or employers.",
        fix: "Align travel duration, host status, and leave return dates across every detail saved in your preparation profile.",
      },
      {
        mistake: "Speaking too rapidly or volunteering long unsolicited background histories.",
        fix: "Practice stopping cleanly after 2 to 3 direct sentences and letting the officer guide the follow-up.",
      },
      {
        mistake: "Reciting third-party memorized templates instead of factual personal explanations.",
        fix: "Drill dynamic follow-ups out loud so your own authentic reasoning stays consistent regardless of phrasing.",
      },
    ],
    rubricTitle: "How Your Session Report Scores Readiness",
    rubricDimensions: [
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
    ],
    languageCallout: {
      title: "11 Live Practice Languages Supported",
      description:
        "Clarify your story in Urdu, Hindi, Arabic, Spanish, French, Punjabi, or English—then switch to English for realistic consular window pacing.",
    },
  },
  faq: {
    eyebrow: "Frequently Asked Questions",
    heading: "US Consular Interview Preparation FAQs",
    subtitle:
      "Clear, factual answers on U.S. Embassy interview timing, supported VisaPrepAI tracks, and how to practice safely.",
    items: [
      {
        q: "Why do U.S. embassy interviews move so quickly?",
        a: "Consular officers handle high daily applicant volumes and review your DS-160 beforehand. Short 1-to-3 minute interviews focus straight on verifying intent, credibility, and consistency.",
      },
      {
        q: "Which U.S. visa tracks are included inside VisaPrepAI?",
        a: "VisaPrepAI supports dedicated preparation setups for US B1/B2 Visitor, F-1 Student, J-1 Exchange, C1/D Crewmember, and H-1B/L-1 employment interviews across desktop and our Mobile Browser Web App (Android & iOS — No Download Needed).",
      },
      {
        q: "What should I avoid bringing or saying at the consular window?",
        a: "Never exaggerate travel details or present inconsistent information. Answer concisely in 2 to 3 truthful sentences and hand over supporting documents only if the officer specifically requests them.",
      },
      {
        q: "Can I preview VisaPrepAI before purchasing a plan?",
        a: "Yes. You can create a free passwordless account with a 6-digit email code, configure your applicant profile, and test the public interactive demo (/demo) before choosing a credit pack or plan.",
      },
      {
        q: "Do I need to enter my passport number, SEVIS ID, or bank statements?",
        a: "No. VisaPrepAI uses privacy-first preparation fields (visa type, general travel purpose, funding type, and sponsor context) and never asks for passport numbers, SEVIS IDs, or bank credentials.",
      },
      {
        q: "Does VisaPrepAI guarantee my U.S. visa will be issued?",
        a: "No. VisaPrepAI is an independent AI communication simulator for educational preparation. All visa adjudications are made exclusively by U.S. Department of State consular officers.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Ready for Your U.S. Embassy Appointment?",
    title: "Practice Your U.S. Visa Interview Out Loud Before Interview Morning",
    description:
      "Sign in with a 6-digit email code in seconds, set up your B1/B2, F-1, J-1, or H-1B profile, and run a realistic voice rehearsal with instant DS-160 alignment feedback.",
    primaryCta: {
      label: "Start Free US Interview",
      href: "/login?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "usa_final_cta_primary",
    },
    secondaryCta: {
      label: "Compare Plans & Credits",
      href: "/pricing",
      location: "usa_final_cta_pricing",
    },
    reassurancePoints: [
      "1 Free 3-Min Diagnostic included",
      "Mobile Browser Web App (Android & iOS — No Download Needed)",
      "11 supported practice languages",
    ],
    backgroundImageSrc: "/marketing/cta_airplane_sky.webp",
    relatedTracks: [
      {
        href: "/b1-b2-visa",
        label: "US B1/B2 Visitor Simulator",
        desc: "Tourism, parents visiting family & business trips",
      },
      {
        href: "/f1-visa",
        label: "US F-1 Student Simulator",
        desc: "Form I-20 math, university fit & 214(b) ties",
      },
      {
        href: "/visa-interview/canada",
        label: "Canada Visa Preparation",
        desc: "Study Permit, TRV & CBSA arrival prep",
      },
    ],
    relatedArticles: [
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
      {
        href: "/blog/how-to-prepare-after-section-214b-us-visa-refusal",
        title: "How to Prepare After a Section 214(b) US Visa Refusal",
      },
    ],
    disclaimerText:
      "VisaPrepAI is an independent AI communication practice tool and is not affiliated with the U.S. Embassy, Department of State, or USCIS. Official U.S. visa information is published at travel.state.gov and uscis.gov. We never provide legal counsel or guarantee official visa outcomes.",
  },
};

export default function UsaVisaPage() {
  return <LandingPageBuilder config={USA_LANDING_CONFIG} />;
}
