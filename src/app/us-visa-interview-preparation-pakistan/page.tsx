import type { Metadata } from "next";
import { LandingPageBuilder } from "@/components/landing/LandingPageBuilder";
import type { LandingPageConfig } from "@/components/landing/types";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "US Visa Interview Preparation in Pakistan (Islamabad & Karachi) | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Practice US B1/B2 & F-1 visa interview questions for US Embassy Islamabad and Karachi Consulate in English, Urdu, or Punjabi. FBR, SECP & PKR tie coaching from $5 (~PKR 1,390).",
  path: "/us-visa-interview-preparation-pakistan",
  image: "/images/landing/usa-consular-hero.webp",
  imageAlt:
    "Pakistani visa applicant rehearsing US Embassy Islamabad and Karachi Consulate interview questions out loud on VisaPrepAI",
});

const PAKISTAN_US_VISA_CONFIG: LandingPageConfig = {
  canonicalPath: "/us-visa-interview-preparation-pakistan",
  serviceName: "US Visa Interview Preparation in Pakistan (Islamabad & Karachi)",
  serviceDescription:
    "AI voice mock interview simulator tailored for Pakistani US B1/B2, F-1, J-1, and H-1B applicants attending US Embassy Islamabad or US Consulate General Karachi, covering FBR tax alignment, PKR salary/business ties, and English/Urdu/Punjabi rehearsal.",
  serviceType: "AI US Visa Interview Practice Simulator for Pakistan",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "United States Visas", href: "/visa-interview/usa" },
    { label: "Pakistan (Islamabad & Karachi)" },
  ],
  hero: {
    variant: "editorial",
    badge: "Pakistan Consular Prep • US Embassy Islamabad & Karachi Consulate",
    title: "US Visa Interview Preparation for Pakistani Applicants",
    description:
      "Standing at the consular window in Islamabad or Karachi gives you 90 seconds to 3 minutes to prove clear intent. Rehearse realistic voice follow-ups on your DS-160, FBR tax returns, PKR income, Form I-20 sponsor math, and home-country ties—in English, Urdu, or Punjabi.",
    primaryCta: {
      label: "Start Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "pk_usa_hero_primary",
    },
    secondaryCta: {
      label: "Practice in Urdu Voice",
      href: "/visa-interview-preparation-in-urdu",
      location: "pk_usa_hero_urdu",
    },
    benefits: [
      "Islamabad & Karachi window pacing",
      "FBR / SECP / PKR tie-building drills",
      "$5 (~PKR 1,390) Trial • Code VISAPAK10",
    ],
    imageSrc: "/images/landing/usa-consular-hero.webp",
    imageAlt:
      "Pakistani professional practicing spoken U.S. visa interview answers before an appointment at US Embassy Islamabad",
    imageBadge: "English • Urdu • Punjabi Voice AI",
    floatingPrompt: {
      eyebrow: "Islamabad / Karachi Window Prompt",
      question:
        "What business or employment ties do you hold in Pakistan, and how does your declared PKR monthly income fund this U.S. trip?",
      metricLabel: "Pakistan Rubric Check",
      metricValue: "DS-160 Income Match • FBR / Employer Tie",
      statusLabel: "Live Voice AI",
    },
  },
  sectionOrder: [
    "trust",
    "subTracks",
    "editorialIntro",
    "interactiveAnswerLab",
    "howItWorks",
    "benefits",
    "educationalDeepDive",
    "productShowcase",
    "faq",
    "finalCta",
  ],
  trustItems: [
    {
      eyebrow: "Local Consular Context",
      title: "Islamabad & Karachi Pacing",
      detail: "Built for fast 90-second to 3-minute window exchanges where spoken clarity outweighs thick document folders.",
      icon: "clock",
    },
    {
      eyebrow: "Bilingual Readiness",
      title: "English, Urdu & Punjabi Voice",
      detail: "Students drill crisp academic English; parents & B1/B2 visitors can rehearse naturally in Urdu or Punjabi.",
      icon: "languages",
    },
    {
      eyebrow: "Pakistani Financial Context",
      title: "FBR, SECP & PKR Framing",
      detail: "Practice explaining PKR salary slips, Active Taxpayer List (ATL) returns, family enterprises, or IT export income.",
      icon: "chart",
    },
    {
      eyebrow: "Accessible Local Pricing",
      title: "From $5 (~PKR 1,390)",
      detail: "Start with 1 Free 3-Min Diagnostic, then unlock 2 credits ($5) or 10 credits ($15 / ~PKR 4,170)—save 10% with VISAPAK10.",
      icon: "shield",
    },
  ],
  subTracks: {
    eyebrow: "Select Your Pakistan-to-USA Track",
    title: "Dedicated Simulators for Pakistani B1/B2, F-1 & Re-Applicants",
    subtitle:
      "Choose the exact U.S. visa pathway matching your Islamabad or Karachi appointment so follow-up questions target your real vulnerabilities.",
    items: [
      {
        code: "B1/B2 Pakistan",
        title: "US B1/B2 Visitor & Business Visa (Pakistan)",
        desc: "Salaried professionals, SECP/Chamber business owners, IT freelancers, and parents visiting children in the USA. Drills trip budget realism, approved employer NOC dates, and family/business anchors in Lahore, Karachi, or Islamabad.",
        href: "/b1-b2-visa",
        formsNote: "DS-160 • FBR / Employer Ties",
        ctaLabel: "Open B1/B2 Simulator",
      },
      {
        code: "F-1 Pakistan",
        title: "US F-1 Student Visa (Bachelor's, Master's & PhD)",
        desc: "Rehearse university shortlist logic, exact Form I-20 USD cost vs. parental PKR income and liquid bank savings, study-gap explanations, and concrete post-graduation career plans in Pakistan.",
        href: "/f1-visa",
        formsNote: "Form I-20 • SEVIS • Sponsor Math",
        ctaLabel: "Open F-1 Simulator",
      },
      {
        code: "Urdu Voice",
        title: "Urdu Spoken Visa Interview Simulator",
        desc: "Ideal for Pakistani parents, spouses, and senior business travelers preparing for B1/B2 visitor interviews who want to organize calm, accurate Urdu answers or rehearse before switching to English.",
        href: "/visa-interview-preparation-in-urdu",
        formsNote: "اردو + Roman Urdu + English",
        ctaLabel: "Explore Urdu Practice",
      },
      {
        code: "214(b) Recovery",
        title: "Section 214(b) Refusal Re-Applicant Track",
        desc: "Previously refused in Islamabad or Karachi? Practice answering 'What has materially changed since your last application?' clearly without defensive blame or DS-160 contradictions.",
        href: "/section-214b-refusal-mock-interview",
        formsNote: "Updated DS-160 • Change Proof",
        ctaLabel: "Practice 214(b) Recovery",
      },
    ],
  },
  editorialIntro: {
    eyebrow: "Islamabad Diplomatic Enclave & Karachi Consulate Realities",
    title: "Why Pakistani Applicants Lose Strong Cases in the First 30 Seconds",
    lead: "By the time you pass Diplomatic Enclave shuttle security in Islamabad or step up to the glass booth at the US Consulate in Karachi, fatigue and nerves are high—and consular officers rarely inspect paper files unless your spoken answer earns credibility first.",
    paragraphs: [
      "Across Pakistan, thousands of well-qualified doctors, software exporters, corporate managers, and university admits receive INA Section 214(b) refusals not because they lack funds, but because their spoken answers contradict their DS-160 monthly PKR income, sound copied from generic consultant scripts, or rely on unexplained lump-sum bank deposits.",
      "VisaPrepAI trains you to explain Pakistani employment, FBR tax-backed business cash flow, remote USD contractor remittances, or parental Form I-20 sponsorship in two crisp, truthful sentences—and tests you with live follow-ups before embassy morning.",
    ],
    imageSrc: "/images/landing/usa-embassy-prep-editorial.webp",
    imageAlt:
      "Pakistani visa applicant reviewing DS-160 figures and practicing voice answers calmly on a laptop",
    imageCaption:
      "Translating PKR income, FBR tax filings, and Pakistani employer or business duties into clear 15-second answers removes avoidable hesitation at the window.",
    imagePosition: "right",
    quickFacts: [
      { label: "Pakistan U.S. Posts", value: "US Embassy Islamabad & US Consulate Karachi" },
      { label: "Voice Practice Languages", value: "English, Urdu, Punjabi & 8 more" },
      { label: "Entry Packs (PKR Ref.)", value: "Free 3-Min • $5 (~PKR 1,390) • $15 (~PKR 4,170)" },
      { label: "Pakistan Saver Code", value: "VISAPAK10 (10% OFF packs & plans)" },
    ],
  },
  interactiveAnswerLab: {
    eyebrow: "Pakistan Consular Answer Lab",
    title: "Weak vs. Strong Answers for Islamabad & Karachi Interviews",
    subtitle:
      "Click each scenario below to compare common Pakistani interview mistakes against concise, DS-160-aligned spoken responses.",
    practiceCta: {
      label: "Test Your Answers by Voice",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "pk_usa_answer_lab_cta",
    },
    scenarios: [
      {
        id: "pkr-income-b1b2",
        category: "PKR Income & Trip Budget (B1/B2)",
        question: "What do you do in Pakistan, and what is your monthly income?",
        officerContext:
          "Officers immediately compare your spoken PKR figure against Box 'Monthly Income in Local Currency' on your DS-160 to verify whether a $3,500 U.S. trip makes economic sense.",
        weakAnswer:
          "\"I do import-export and property work in Lahore. Alhamdulillah business is very good and I have 9 million rupees sitting in my bank statement right now.\"",
        weakIssue:
          "Dodges exact monthly cash flow, mentions vague 'property work' without verifiable operational structure, and leans on a static bank balance that looks like parked funds.",
        strongAnswer:
          "\"I own an SECP-registered auto-parts distribution firm in Lahore supplying 40 retail dealers since 2019. My net monthly drawings declared on my FBR tax return average PKR 650,000—roughly $2,300—and I am funding this 12-day Chicago trade and leisure visit from accumulated business profits.\"",
        whyItWorks:
          "Connects formal registration, tenure, customer footprint, and FBR-aligned monthly PKR + USD equivalent cleanly in two verifiable sentences.",
        idealPacing: "15–19 seconds",
      },
      {
        id: "remote-freelancer",
        category: "IT Exporter / Remote Developer",
        question: "If you work remotely for international clients, why would you return to Pakistan?",
        officerContext:
          "Pakistani software engineers and PSEB-registered freelancers face heightened 214(b) scrutiny if an officer suspects they can work from inside the United States.",
        weakAnswer:
          "\"I work online on Upwork and direct contracts so I can work from anywhere, and I just want to tour New York and California for a month.\"",
        weakIssue:
          "Saying 'I can work from anywhere' signals zero geographic anchor to Pakistan and raises unauthorized U.S. remote-work concerns.",
        strongAnswer:
          "\"I lead a six-person software delivery studio registered in Islamabad serving UK and Gulf healthcare clients, earning PKR 920,000 monthly via official banking remittances. I am visiting San Francisco for 10 days to attend a developer conference and return October 18 to oversee our local engineering team and family in Islamabad.\"",
        whyItWorks:
          "Highlights local staff supervision, non-U.S. client anchor or legitimate B-1 conference scope, official remittance trail, and fixed return responsibility.",
        idealPacing: "16–20 seconds",
      },
      {
        id: "f1-sponsor-pakistan",
        category: "F-1 Parental Sponsorship (PKR to USD)",
        question: "Your Form I-20 shows $39,400 per year. How will your family in Pakistan pay for this?",
        officerContext:
          "Officers test whether Pakistani F-1 students understand exchange-rate affordability beyond Year 1 without depleting all family liquidity.",
        weakAnswer:
          "\"My father is sponsoring me. He has agricultural land and 1.8 crore rupees in his Meezan Bank account, which is more than enough for my first year.\"",
        weakIssue:
          "Illiquid land cannot pay tuition, and quoting a single PKR balance without annual ongoing income raises doubts about Year 2 funding.",
        strongAnswer:
          "\"After my $11,000 merit scholarship, my net first-year Form I-20 cost is $28,400. My father—a senior telecom director in Karachi earning PKR 1.15 million monthly ($49,000/year)—is funding me from PKR 19 million ($68,000) in seasoned personal savings held over three years.\"",
        whyItWorks:
          "Converts PKR income and seasoned liquid savings transparently into USD so the officer immediately sees multi-year sustainability.",
        idealPacing: "16–20 seconds",
      },
      {
        id: "parents-urdu-visit",
        category: "Parents Visiting US Children",
        question: "Which children live in the United States, and who stays behind in Pakistan?",
        officerContext:
          "For Pakistani parents visiting an H-1B, F-1, or U.S. citizen child, officers assess whether the parents plan a brief milestone visit or indefinite stay.",
        weakAnswer:
          "\"Our son is a doctor in Houston and wants us to stay six months with him to help take care of our new grandchild while he works.\"",
        weakIssue:
          "Six-month stays combined with 'taking care of a grandchild while parents work' can be construed as unauthorized childcare labor and weak home ties.",
        strongAnswer:
          "\"Our elder son is an internal medicine resident in Houston on an H-1B visa. My wife and I are visiting for three weeks in May to spend family time with him, then returning to Faisalabad where I manage our textile sizing unit and live with our younger son and elderly mother.\"",
        whyItWorks:
          "Keeps the stay modest (3 weeks), states the U.S. child's status honestly, and names active daily business and immediate family responsibilities in Pakistan.",
        idealPacing: "14–18 seconds",
      },
    ],
  },
  howItWorks: {
    eyebrow: "Simple 3-Step Preparation",
    title: "Rehearse From Lahore, Karachi, Islamabad, or Anywhere in Pakistan",
    subtitle:
      "No Sensitive IDs Needed: VisaPrepAI never asks for your CNIC, passport number, FBR login, or bank account numbers.",
    cta: {
      label: "Start Your Free Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "pk_usa_how_it_works_cta",
    },
    steps: [
      {
        stepNumber: "01",
        shortTitle: "Set Pakistan Profile",
        title: "Select Your Visa Class, Post & Language Preference",
        description:
          "Choose US B1/B2, F-1, J-1, or H-1B, enter high-level context (salaried, SECP business, IT exporter, student, or retired parent), and pick English, Urdu, or Punjabi.",
        durationNote: "~60 seconds",
        bullets: [
          "1 Free 3-Minute Diagnostic included on signup (Google or Email OTP)",
          "Zero passport, CNIC, or SEVIS ID numbers required",
        ],
        screenshotSrc: "/media/screenshots/visaprep-setup.webp",
        screenshotAlt: "VisaPrepAI setup wizard configured for a Pakistani US visa applicant",
      },
      {
        stepNumber: "02",
        shortTitle: "Speak Under Pressure",
        title: "Answer Adaptive Consular Follow-Ups Out Loud",
        description:
          "Speak hands-free on your laptop or mobile browser. If your PKR-to-USD funding answer or travel itinerary sounds vague, the AI consular officer probes deeper in real time.",
        durationNote: "3–8 min live voice",
        bullets: [
          "Optimized for 4G/LTE & broadband connections across Pakistan",
          "Simulates rapid Islamabad & Karachi consular booth pacing",
        ],
        screenshotSrc: "/media/screenshots/visaprep-interview-room.webp",
        screenshotAlt: "Live AI voice visa mock interview session on VisaPrepAI",
      },
      {
        stepNumber: "03",
        shortTitle: "4-Pillar Scorecard",
        title: "Fix Red Flags Before Appointment Morning",
        description:
          "Get an immediate rubric report scoring Clarity, DS-160 Consistency, Home Ties, and Financial Credibility—with stronger 2-sentence rewrites tailored to your profile.",
        durationNote: "Instant transcript & score",
        bullets: [
          "Upgrade anytime with $5 (~PKR 1,390) or $15 (~PKR 4,170) credit packs",
          "Apply promo code VISAPAK10 at checkout for 10% OFF",
        ],
        screenshotSrc: "/media/screenshots/visaprep-report.webp",
        screenshotAlt: "VisaPrepAI 4-pillar readiness score and answer rewrite report",
      },
    ],
  },
  benefits: {
    eyebrow: "Built for Pakistan's Applicant Profiles",
    title: "Practical Coaching That Beats Generic Consultant Templates",
    subtitle:
      "Consular officers in Islamabad and Karachi hear identical memorized lines every morning. Authentic, number-accurate answers stand apart immediately.",
    featured: {
      badge: "Transparent PKR-Friendly Packs",
      title: "Practice 4 to 10 Full Rounds for Less Than One Consultant Visit",
      description:
        "Start with 1 Free 3-Minute Diagnostic to hear your baseline score. Need deeper drills before your embassy date? Grab a one-time $5 (~PKR 1,390) 2-Credit Trial Pack or $15 (~PKR 4,170) 10-Credit Intensive Pack—no recurring subscription required, or choose Starter ($19/mo) / Pro ($49/mo). Use code VISAPAK10 for 10% OFF.",
      bullets: [
        "Works instantly on international Visa/Mastercard debit & credit cards",
        "Credits sync across desktop browser and Android/iPhone mobile web",
        "Practice both Urdu concept clarity and crisp English window delivery",
      ],
      cta: {
        label: "View Credit Packs & Pricing",
        href: "/pricing",
        location: "pk_usa_benefits_pricing",
      },
    },
    principles: [
      {
        number: "01",
        title: "DS-160 & FBR Alignment",
        detail:
          "Keep your spoken monthly PKR earnings, employer tenure, and business role 100% consistent with your submitted DS-160 and tax records.",
      },
      {
        number: "02",
        title: "Seasoned Funds Over Sudden Deposits",
        detail:
          "Explain ongoing salary or business cash flow clearly instead of quoting unseasoned lump-sum bank transfers made weeks before the interview.",
      },
      {
        number: "03",
        title: "Interpreter Etiquette for Parents",
        detail:
          "B1/B2 parents uncomfortable in English can rehearse in Urdu on VisaPrepAI and politely request an official Urdu/Punjabi interpreter at the window—whereas F-1 students must answer in fluent English.",
      },
      {
        number: "04",
        title: "Concrete Pakistan Return Anchors",
        detail:
          "Replace emotional promises ('I love Pakistan') with verifiable job leave dates, active clients, university ROI in Karachi/Lahore/Islamabad, and immediate family duties.",
      },
    ],
  },
  educationalDeepDive: {
    eyebrow: "Pakistan Document-to-Speech Guide",
    title: "Aligning Pakistani Paperwork With What You Say at the Window",
    subtitle:
      "Even though U.S. officers rarely ask to read paper documents, knowing the exact numbers on your supporting records keeps your spoken answers rock-solid.",
    documentMatrixTitle: "Pakistan US Visa Spoken Consistency Matrix",
    documentMatrix: [
      {
        visaTrack: "Salaried B1/B2 Professional",
        primaryForms: "DS-160 • Employer NOC • 6-Mo Salary Bank Trail",
        spokenAlignmentFocus:
          "Exact designation, years with company, net monthly PKR salary matching DS-160, approved leave dates, and self-funded trip budget.",
        typicalDuration: "90 sec – 2.5 min",
      },
      {
        visaTrack: "Business Owner / Exporter (B1/B2)",
        primaryForms: "DS-160 • NTN / FBR ATL • SECP / Chamber Cert",
        spokenAlignmentFocus:
          "What product/service you sell, active employees/clients, monthly PKR drawings, and specific U.S. trade show or holiday dates.",
        typicalDuration: "2 – 3 min",
      },
      {
        visaTrack: "F-1 Academic Student (BS / MS / PhD)",
        primaryForms: "DS-160 • Form I-20 • SEVIS Receipt • Sponsor Bank/FBR",
        spokenAlignmentFocus:
          "Why this U.S. syllabus fits your prior degree, exact I-20 net USD cost after scholarship, sponsor's annual PKR/USD income, and Pakistan career target.",
        typicalDuration: "2 – 4 min",
      },
      {
        visaTrack: "Parents Visiting US Family (B-2)",
        primaryForms: "DS-160 • Child's US Visa/Status Copy • Property/Pension Ties",
        spokenAlignmentFocus:
          "Child's exact city, occupation, and legal status (H-1B, F-1, Green Card, Citizen), short visit duration (2–4 weeks), and family/business remaining in Pakistan.",
        typicalDuration: "90 sec – 3 min",
      },
    ],
    mistakesTitle: "Top Islamabad & Karachi Mistakes Caught During Simulation",
    commonMistakes: [
      {
        mistake: "Quoting annual or household PKR income when the officer asks for your personal monthly income listed on the DS-160.",
        fix: "Check the exact monthly PKR figure entered on your DS-160 before rehearsing and state both PKR and approximate USD clearly if helpful.",
      },
      {
        mistake: "Pushing FBR returns, property deeds, or invitation letters under the glass before the officer asks a question.",
        fix: "Keep documents neatly organized in hand, make calm eye contact, and present a paper only if specifically requested.",
      },
      {
        mistake: "F-1 students naming generic U.S. rankings instead of 2–3 specific courses and a realistic job market plan in Pakistan.",
        fix: "Connect two exact syllabus modules to concrete employers or industries growing in Karachi, Lahore, or Islamabad.",
      },
      {
        mistake: "Hiding a brother, sister, or cousin living in the United States out of fear of 214(b).",
        fix: "Disclose U.S. relatives 100% truthfully matching your DS-160 and calmly distinguish your own career and family anchors in Pakistan.",
      },
    ],
    rubricTitle: "4-Pillar AI Readiness Rubric",
    rubricDimensions: [
      {
        name: "Clarity & Pacing",
        weightNote: "10–20s Window Rhythm",
        focus: "Scores direct first-sentence answers free of nervous rambling or memorized monologues.",
      },
      {
        name: "DS-160 Consistency",
        weightNote: "Zero Contradictions",
        focus: "Cross-checks spoken dates, PKR income, travel history, and U.S. family against your profile.",
      },
      {
        name: "Home Ties (214b)",
        weightNote: "Pakistan Return Proof",
        focus: "Evaluates concrete employment, business supervision, and family responsibilities in Pakistan.",
      },
      {
        name: "Financial Credibility",
        weightNote: "PKR / USD Math",
        focus: "Verifies logical affordability across FBR income, seasoned savings, scholarships, and trip costs.",
      },
    ],
    languageCallout: {
      title: "Need to Practice in Urdu First?",
      description:
        "Visit our dedicated Urdu Voice Simulator (/visa-interview-preparation-in-urdu) for Nastaliq Urdu + Roman Urdu + English scripts tailored for parents and first-time visitors.",
    },
  },
  productShowcase: {
    eyebrow: "Real VisaPrepAI Screens",
    title: "Practice Anytime on Laptop or Mobile Browser Across Pakistan",
    subtitle:
      "Review real screens from the live VisaPrepAI workspace—no app download bloat, instant transcript scoring, and full voice simulation 24/7.",
    highlights: [
      "1 Free 3-Minute Diagnostic before buying any pack",
      "$5 (~PKR 1,390) Trial Pack & $15 (~PKR 4,170) 10-Credit Pack (save 10% with VISAPAK10)",
      "Live English, Urdu & Punjabi voice roleplay with adaptive follow-ups",
      "Check DS-160 spoken consistency with our 15-field cross-check guide",
    ],
    screens: [
      {
        id: "pk-report",
        label: "4-Pillar Report",
        title: "Instant Readiness Score & Stronger Phrasing",
        caption:
          "Spot exactly where a PKR funding answer or home-tie explanation sounded hesitant—and rehearse the improved version immediately.",
        src: "/media/screenshots/visaprep-report.webp",
        alt: "VisaPrepAI 4-pillar visa readiness scorecard and transcript feedback",
      },
      {
        id: "pk-voice",
        label: "Live Voice Booth",
        title: "Realistic Consular Window Pacing",
        caption:
          "Practice speaking out loud under realistic time pressure instead of silently skimming static question lists.",
        src: "/media/screenshots/visaprep-interview-room.webp",
        alt: "VisaPrepAI live voice consular roleplay room",
      },
      {
        id: "pk-setup",
        label: "60-Second Setup",
        title: "Tailored to Your Visa & Sponsor Setup",
        caption:
          "Configure B1/B2, F-1, J-1, or H-1B in seconds using privacy-safe tap options.",
        src: "/media/screenshots/visaprep-setup.webp",
        alt: "VisaPrepAI visa interview profile configuration screen",
      },
    ],
    primaryCta: {
      label: "Launch Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "pk_usa_showcase_primary",
    },
    secondaryCta: {
      label: "Read 15-Field DS-160 Guide",
      href: "/ds-160-interview-consistency-guide",
      location: "pk_usa_showcase_ds160",
    },
  },
  faq: {
    eyebrow: "Pakistan US Visa FAQs",
    heading: "US Embassy Islamabad & Karachi Consulate Interview FAQs",
    subtitle:
      "Practical answers on Urdu interpreters, FBR/PKR financials, pricing in Pakistan, and how VisaPrepAI prepares you.",
    items: [
      {
        q: "Are interview questions different between US Embassy Islamabad and US Consulate Karachi?",
        a: "Both posts apply the exact same U.S. Immigration and Nationality Act (INA Section 214(b)) standards and review your DS-160 on screen before you step up. Regardless of whether you interview in Islamabad or Karachi, expect 3 to 6 rapid questions lasting 90 seconds to 3 minutes focused on trip purpose, funding math, and home ties in Pakistan.",
      },
      {
        q: "Can I or my parents give a US B1/B2 visa interview in Urdu in Islamabad or Karachi?",
        a: "For B1/B2 visitor visas, elderly parents or applicants who are not fluent in English may politely request an Urdu or Punjabi interpreter at the consular window (subject to post staffing). However, F-1 student and H-1B work visa applicants are expected to interview in clear English. VisaPrepAI lets you practice in Urdu, Punjabi, or English so your facts stay clear in either language.",
      },
      {
        q: "How much does VisaPrepAI cost in Pakistani Rupees (PKR), and is there a discount code?",
        a: "Every new account includes 1 Free 3-Minute Diagnostic session. One-time credit packs start at $5 (~PKR 1,390 for 2 credits) and $15 (~PKR 4,170 for 10 credits), or $39 (30 credits), alongside optional Starter ($19/mo) and Pro ($49/mo) plans. Enter promo code VISAPAK10 at checkout for 10% OFF (final PKR bank charge depends on your card issuer's live USD exchange rate).",
      },
      {
        q: "How should I explain FBR tax returns, PKR salary, or freelance USD income?",
        a: "State your exact occupation, years of operation, and net monthly PKR income matching the figure entered on your DS-160. Avoid exaggerating or relying on sudden unseasoned bank deposits; officers look for steady, verifiable cash flow and ongoing professional commitments in Pakistan.",
      },
      {
        q: "Do I need to upload my Pakistani passport, CNIC, or bank statements to VisaPrepAI?",
        a: "Never. VisaPrepAI is privacy-first and never requests your passport number, CNIC, DS-160 barcode ID, or bank statements. You simply select general preparation parameters so the AI officer asks relevant questions.",
      },
      {
        q: "Is VisaPrepAI affiliated with the US Embassy Islamabad or US Consulate Karachi?",
        a: "No. VisaPrepAI is an independent AI communication training platform and has zero affiliation with the U.S. Department of State, US Embassy Islamabad, US Consulate Karachi, or Aegis/USTravelDocs. Practicing does not guarantee visa issuance.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Appointment Coming Up in Islamabad or Karachi?",
    title: "Test Your Spoken Readiness Free Before You Travel to the Embassy",
    description:
      "Run your free 3-minute AI voice diagnostic in English, Urdu, or Punjabi today—and unlock 2-credit ($5 / ~PKR 1,390) or 10-credit ($15 / ~PKR 4,170) packs with code VISAPAK10 (10% OFF).",
    primaryCta: {
      label: "Start Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "pk_usa_final_primary",
    },
    secondaryCta: {
      label: "Explore Urdu Voice Simulator",
      href: "/visa-interview-preparation-in-urdu",
      location: "pk_usa_final_urdu",
    },
    reassurancePoints: [
      "1 Free 3-Min Diagnostic included",
      "Code VISAPAK10 saves 10%",
      "Zero CNIC or passport numbers needed",
    ],
    backgroundImageSrc: "/marketing/cta_airplane_sky.webp",
    relatedTracks: [
      {
        href: "/b1-b2-visa",
        label: "US B1/B2 Visitor Visa Simulator",
        desc: "Tourism, business meetings & parents visiting US family",
      },
      {
        href: "/f1-visa",
        label: "US F-1 Student Visa Simulator",
        desc: "Form I-20 sponsor math, study plans & 214(b) ties",
      },
      {
        href: "/visa-interview-preparation-in-urdu",
        label: "Visa Interview Prep in Urdu",
        desc: "Bilingual Nastaliq Urdu, Roman Urdu & English voice practice",
      },
    ],
    relatedArticles: [
      {
        href: "/blog/us-f1-visa-interview-guide-pakistan-applicants",
        title: "US F-1 Visa Interview Guide for Pakistani Applicants (Islamabad & Karachi)",
      },
      {
        href: "/ds-160-interview-consistency-guide",
        title: "DS-160 Interview Consistency Guide: 15 Fields Officers Cross-Check",
      },
      {
        href: "/blog/us-b1-b2-visitor-visa-interview-guide-for-parents-urdu-hindi-tips",
        title: "US B1/B2 Visitor Visa Interview Guide for Parents (Urdu & Hindi Tips)",
      },
      {
        href: "/blog/how-to-prepare-after-section-214b-us-visa-refusal",
        title: "How to Prepare After a Section 214(b) US Visa Refusal",
      },
    ],
    disclaimerText:
      "VisaPrepAI is an independent educational AI voice simulator and is not affiliated with the U.S. Embassy in Islamabad, the U.S. Consulate General in Karachi, or the U.S. Department of State. Approximate PKR amounts (~PKR 1,390 / ~PKR 4,170) are shown for convenience based on USD checkout pricing ($5 / $15). We do not offer legal advice or guarantee visa approval.",
  },
};

export default function PakistanUsVisaPreparationPage() {
  return <LandingPageBuilder config={PAKISTAN_US_VISA_CONFIG} />;
}
