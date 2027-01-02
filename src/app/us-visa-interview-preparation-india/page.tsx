import type { Metadata } from "next";
import { LandingPageBuilder } from "@/components/landing/LandingPageBuilder";
import type { LandingPageConfig } from "@/components/landing/types";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "US Visa Interview Practice India (Hyderabad, Mumbai & Delhi) | VisaPrepAI",
  absoluteTitle: true,
  description:
    "AI mock interview practice for Indian US F-1, B1/B2 & H-1B applicants across Hyderabad, Mumbai, Delhi, Chennai & Kolkata. Education loan, ITR & Hindi/English drills from $5 (~₹423).",
  path: "/us-visa-interview-preparation-india",
  image: "/images/landing/f1-hero-bg.webp",
  imageAlt:
    "Indian applicant rehearsing US Consulate Hyderabad, Mumbai, and New Delhi visa interview questions on VisaPrepAI",
});

const INDIA_US_VISA_CONFIG: LandingPageConfig = {
  canonicalPath: "/us-visa-interview-preparation-india",
  serviceName: "US Visa Interview Preparation in India (F-1, B1/B2 & H-1B)",
  serviceDescription:
    "Real-time AI voice consular roleplay tailored for Indian US F-1 student, B1/B2 visitor, and H-1B/L-1 work visa applicants attending Hyderabad, Mumbai, New Delhi, Chennai, or Kolkata posts—covering education loans, 3-year ITRs, LCA petitions, and Hindi/English support.",
  serviceType: "AI US Visa Interview Practice Simulator for India",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "United States Visas", href: "/visa-interview/usa" },
    { label: "India (All 5 US Posts)" },
  ],
  hero: {
    variant: "cinematic",
    badge: "India Consular Prep • Hyderabad • Mumbai • New Delhi • Chennai • Kolkata",
    title: "US Visa Mock Interview Practice Built for Indian Applicants",
    description:
      "After VAC biometrics, your actual U.S. Consulate window interview lasts just 90 seconds to 3.5 minutes. Practice crisp spoken answers on Form I-20 education loans (Credila, SBI, Prodigy, MPOWER), parental ITRs, H-1B client-site duties, or B1/B2 family visits—in English, Hindi, Punjabi, or Bengali.",
    primaryCta: {
      label: "Start Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "in_usa_hero_primary",
    },
    secondaryCta: {
      label: "Hindi Voice Prep for Parents",
      href: "/visa-interview-preparation-in-hindi",
      location: "in_usa_hero_hindi",
    },
    benefits: [
      "F-1, B1/B2 & H-1B India drills",
      "Education loan & ITR sponsor math",
      "$5 (~₹423) Trial • Code VISAIN10",
    ],
    imageSrc: "/images/landing/f1-hero-bg.webp",
    imageAlt:
      "Indian student and professional preparing for a U.S. Consulate visa interview using VisaPrepAI voice feedback",
    imageBadge: "All 5 U.S. Consular Posts in India",
    floatingPrompt: {
      eyebrow: "Hyderabad / Mumbai / Chennai Window Prompt",
      question:
        "How much of your Form I-20 cost is covered by your sanctioned education loan versus parental savings, and what is your co-applicant's annual ITR income?",
      metricLabel: "India Rubric Check",
      metricValue: "Loan + ITR Precision • 214(b) Return ROI",
      statusLabel: "Voice Ready",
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
      eyebrow: "All 5 Indian Posts",
      title: "HYD • BOM • DEL • MAA • CCU",
      detail: "Designed for high-volume morning queues across Hyderabad, Mumbai BKC, New Delhi, Chennai & Kolkata.",
      icon: "clock",
    },
    {
      eyebrow: "Indian Financial Nuance",
      title: "Loans, ITRs & Liquid FDs",
      detail: "Practice distinguishing sanctioned education loans and liquid savings from illiquid CA property valuations.",
      icon: "chart",
    },
    {
      eyebrow: "Multilingual Support",
      title: "English, Hindi, Punjabi & Bengali",
      detail: "F-1 & H-1B candidates sharpen English brevity; B1/B2 parents rehearse comfortably in Hindi or Punjabi.",
      icon: "languages",
    },
    {
      eyebrow: "Student-Friendly INR Ref.",
      title: "From $5 (~₹423) Trial Pack",
      detail: "Includes 1 Free 3-Min Diagnostic, $5 (~₹423) 2-Credit Trial & $15 (~₹1,268) 10-Credit Pack—save 10% with VISAIN10.",
      icon: "shield",
    },
  ],
  subTracks: {
    eyebrow: "Choose Your India-to-USA Visa Track",
    title: "Targeted Consular Roleplay for Every Major Indian Applicant Profile",
    subtitle:
      "Select the dedicated track matching your U.S. Consulate appointment so our AI officer stress-tests your exact documentation and spoken storyline.",
    items: [
      {
        code: "F-1 India",
        title: "US F-1 Student Visa (STEM MS, MBA & Undergrad)",
        desc: "Drill university shortlist trade-offs (e.g., 4–6 admits), GRE/TOEFL waivers, HDFC Credila / SBI / Prodigy / MPOWER loan terms, parental ITRs, backlog/gap honesty, and post-MS career ROI in Bengaluru, Hyderabad, Pune, or Gurugram.",
        href: "/f1-visa",
        formsNote: "Form I-20 • Loan Sanction • ITR",
        ctaLabel: "Open F-1 Simulator",
      },
      {
        code: "B1/B2 India",
        title: "US B1/B2 Visitor & Business Visa (Parents & Professionals)",
        desc: "Parents visiting H-1B, F-1, or Green Card children for graduations or family milestones, corporate IT/consulting B-1 meetings, and vacationers proving Form-16 employment or GST business ties.",
        href: "/b1-b2-visa",
        formsNote: "DS-160 • Leave NOC • Host Status",
        ctaLabel: "Open B1/B2 Simulator",
      },
      {
        code: "H-1B / L-1 India",
        title: "US H-1B & L-1 Work Visa Stamping (Hyderabad & Chennai)",
        desc: "Rehearse plain-English explanations of your specialty occupation, direct petitioner supervision vs. end-client project location, LCA wage level/city, and Form I-797 consistency.",
        href: "/h1b-visa",
        formsNote: "Form I-797 • LCA • Client Letter",
        ctaLabel: "Open H-1B Simulator",
      },
      {
        code: "Hindi Voice",
        title: "Hindi Spoken Visa Interview Simulator",
        desc: "Bilingual Devanagari Hindi + Hinglish + English voice simulator built for Indian parents and senior family members preparing for B1/B2 consular windows.",
        href: "/visa-interview-preparation-in-hindi",
        formsNote: "हिंदी + Hinglish + English",
        ctaLabel: "Explore Hindi Practice",
      },
    ],
  },
  editorialIntro: {
    eyebrow: "Inside High-Volume U.S. Consulates in India",
    title: "Why Sounding Like a Coaching-Center Template Triggers Instant Skepticism",
    lead: "During peak Fall and Spring student intakes in Hyderabad, Mumbai, Delhi, and Chennai—or busy B1/B2 mornings—consular officers hear hundreds of nearly identical memorized openings every single day.",
    paragraphs: [
      "When an F-1 applicant recites 'This university offers a flexible curriculum and world-class faculty' or quotes a ₹2.5 Crore CA net-worth certificate without knowing their father's exact ITR annual income and sanctioned education loan split, officers probe immediately—and scripted answers unravel.",
      "VisaPrepAI replaces passive PDF reading with live two-way voice practice. You speak your real numbers out loud—converting ₹ Lakhs into clean USD equivalents when needed—while our AI officer interrupts vague phrasing and grades your 4-pillar readiness in seconds.",
    ],
    imageSrc: "/hero/practice-f1-student.jpg",
    imageAlt:
      "Indian graduate student rehearsing Form I-20 education loan and curriculum answers out loud on laptop",
    imageCaption:
      "Clear command of sanctioned loan terms, liquid savings vs. property assets, and Indian tech/corporate career ROI separates authentic candidates from rehearsed scripts.",
    imagePosition: "left",
    quickFacts: [
      { label: "Indian U.S. Posts Covered", value: "Hyderabad, Mumbai, New Delhi, Chennai, Kolkata" },
      { label: "Supported Indian Languages", value: "English, Hindi, Punjabi, Bengali & more" },
      { label: "Packs (Approx. INR Ref.)", value: "Free 3-Min • $5 (~₹423) • $15 (~₹1,268)" },
      { label: "India Discount Coupon", value: "VISAIN10 (10% OFF packs & plans)" },
    ],
  },
  interactiveAnswerLab: {
    eyebrow: "India Consular Answer Lab",
    title: "Compare Coaching-Script Answers vs. High-Scoring Spoken Replies",
    subtitle:
      "Inspect four high-frequency questions asked across Hyderabad, Mumbai, New Delhi, and Chennai windows—and see why specific Indian financial and technical framing wins clarity.",
    practiceCta: {
      label: "Practice These Prompts Out Loud",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "in_usa_answer_lab_cta",
    },
    scenarios: [
      {
        id: "education-loan-f1",
        category: "F-1 Education Loan & ITR Math",
        question: "How are you funding your Master's degree, and what does your sponsor earn?",
        officerContext:
          "Officers in Hyderabad and Mumbai routinely verify whether unsecured or collateralized loans (Credila, SBI, Prodigy, MPOWER) are paired with realistic co-applicant ITR income.",
        weakAnswer:
          "\"I have taken an education loan and my parents also have ₹1.8 Crore net worth certified by our Chartered Accountant including our house and plot.\"",
        weakIssue:
          "Confuses illiquid real-estate net worth with tuition liquidity, omits the exact Form I-20 USD total, and fails to name the lender or parental annual ITR income.",
        strongAnswer:
          "\"My first-year Form I-20 cost is $46,500. I have a sanctioned education loan of ₹35 Lakhs ($41,500) from SBI Global Ed-Vantage, and my parents—who report a combined ₹28 Lakhs ($33,500) annual income on their ITRs—have set aside ₹18 Lakhs ($21,500) in liquid bank FDs for living and year-two buffers.\"",
        whyItWorks:
          "Separates sanctioned loan liquidity from liquid FDs, cites real ITR income in both INR Lakhs and USD, and skips inflated property valuations.",
        idealPacing: "16–20 seconds",
      },
      {
        id: "parents-visiting-h1b",
        category: "B1/B2 Parents Visiting H-1B Child",
        question: "Who are you visiting in the United States, and why will you return to India?",
        officerContext:
          "Many Indian parents apply for B1/B2 visas to visit sons or daughters working on H-1B or studying on F-1. Clarity on trip length and active roots in India is decisive.",
        weakAnswer:
          "\"We are going to Seattle to stay with our daughter and son-in-law for five or six months because they are very busy with their software jobs.\"",
        weakIssue:
          "A near-maximum 6-month stay paired with 'they are busy with their jobs' hints at domestic caregiving rather than a temporary social visit and shows weak daily ties in India.",
        strongAnswer:
          "\"We are visiting our daughter—a senior software engineer in Seattle on an H-1B visa—for 24 days in June to celebrate her wedding anniversary and tour Washington State. We return to Pune on July 3 where I run my wholesale electrical agency and care for my 82-year-old father.\"",
        whyItWorks:
          "Defines a crisp 24-day itinerary, discloses the child's H-1B status transparently, and anchors timely departure in active business and family duties in Pune.",
        idealPacing: "14–18 seconds",
      },
      {
        id: "h1b-stamping-chennai",
        category: "H-1B Stamping (Chennai / Hyderabad)",
        question: "Will you work in-house for your petitioner or at an end-client location, and what are your duties?",
        officerContext:
          "During H-1B stamping in Chennai and Hyderabad, officers test employer-employee supervision, LCA worksite accuracy, and specialty-occupation depth.",
        weakAnswer:
          "\"My employer placed me on a banking project through a vendor in New Jersey and I do full-stack Java coding as assigned by the client manager.\"",
        weakIssue:
          "Saying 'assigned by the client manager' blurs right-to-control supervision by the H-1B petitioner and reduces a specialty occupation to generic coding.",
        strongAnswer:
          "\"I work directly under my petitioner's VP of Cloud Engineering, assigned to our financial-services client engagement in Jersey City matching my certified LCA at $128,000 annually. I architect distributed payment microservices and security compliance pipelines requiring my B.Tech in Computer Science.\"",
        whyItWorks:
          "Confirms direct petitioner supervision, exact LCA city and salary alignment, and degree-level engineering responsibilities in two clear sentences.",
        idealPacing: "15–19 seconds",
      },
      {
        id: "backlogs-major-switch",
        category: "Academic Backlogs or Major Switch",
        question: "You had four undergraduate backlogs (or switched from Mechanical to Data Science). Why?",
        officerContext:
          "Officers test honesty and academic trajectory when Indian transcripts show early-semester arrears or cross-disciplinary pivots.",
        weakAnswer:
          "\"University grading was very strict in second year and everyone switches to Data Science nowadays because IT jobs pay better.\"",
        weakIssue:
          "Blames university grading and frames the Master's degree as a generic job-market trend rather than earned domain progression.",
        strongAnswer:
          "\"I cleared all four second-year arrears on the next attempt and graduated with a 7.8 CGPA, finishing with a Python predictive-maintenance capstone. Over the past two years at Mahindra Logistics, I built supply-chain forecasting models—which led directly to this M.S. in Applied Data Analytics.\"",
        whyItWorks:
          "Owns the transcript honestly, highlights upward academic recovery, and proves the major switch happened organically through two years of Indian industry work.",
        idealPacing: "16–20 seconds",
      },
    ],
  },
  howItWorks: {
    eyebrow: "How Indian Applicants Prepare on VisaPrepAI",
    title: "Three Steps From VAC Biometrics Week to Consular Window Confidence",
    subtitle:
      "Sign in with Google or a 6-digit email code in seconds—never enter your passport number, Aadhaar, PAN, SEVIS ID, or DS-160 confirmation number.",
    cta: {
      label: "Try 1 Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "in_usa_how_it_works_cta",
    },
    steps: [
      {
        stepNumber: "01",
        shortTitle: "Configure Visa & Post",
        title: "Choose F-1, B1/B2, J-1, or H-1B & Your Funding Profile",
        description:
          "Tap your visa track, funding structure (education loan, parental ITR savings, self-funded Form-16 salary, or U.S. petitioner), and preferred language (English, Hindi, Punjabi, or Bengali).",
        durationNote: "~60 seconds",
        bullets: [
          "1 Free 3-Minute Diagnostic included immediately after sign-in",
          "Privacy-safe setup—zero PAN, Aadhaar, or passport numbers",
        ],
        screenshotSrc: "/media/screenshots/visaprep-setup-hi.webp",
        screenshotAlt: "VisaPrepAI guided setup screen with English and Hindi language options",
      },
      {
        stepNumber: "02",
        shortTitle: "Live Voice Roleplay",
        title: "Speak Naturally With an Adaptive AI Consular Officer",
        description:
          "Practice standing up with your phone or laptop mic. When an answer sounds memorized or skips INR-to-USD math, the AI officer interrupts politely with a realistic follow-up.",
        durationNote: "3–8 min spoken session",
        bullets: [
          "Trains crisp 12–20 second answers built for busy Indian consulates",
          "Works smoothly in Chrome & Safari across Android, iPhone & Desktop",
        ],
        screenshotSrc: "/media/screenshots/visaprep-interview-room.webp",
        screenshotAlt: "VisaPrepAI hands-free voice interview simulator room",
      },
      {
        stepNumber: "03",
        shortTitle: "Instant 4-Pillar Rubric",
        title: "Review Your Transcript, Risk Flags & Stronger Rewrites",
        description:
          "Inspect your score across Clarity, DS-160 Consistency, Home Ties, and Financial Credibility—then drill weak questions again until your numbers flow effortlessly.",
        durationNote: "Instant scorecard",
        bullets: [
          "Unlock 2 credits ($5 / ~₹423) or 10 credits ($15 / ~₹1,268) anytime",
          "Apply coupon code VISAIN10 for 10% OFF packs & subscriptions",
        ],
        screenshotSrc: "/media/screenshots/visaprep-report.webp",
        screenshotAlt: "VisaPrepAI post-session 4-pillar rubric score and answer improvements",
      },
    ],
  },
  benefits: {
    eyebrow: "Why Thousands Prefer Live Voice Rehearsal",
    title: "Stop Memorizing Telegram & YouTube Scripts That Consular Officers Spot Instantly",
    subtitle:
      "Your facts are unique. VisaPrepAI coaches you to express your own academic, career, and family story concisely under real follow-up pressure.",
    featured: {
      badge: "Affordable One-Time Packs (INR Reference)",
      title: "100x More Affordable Than $350+ Ex-Officer Coaching Calls",
      description:
        "Run 1 Free 3-Minute Diagnostic first. When you are ready for full multi-round simulations before Hyderabad, Mumbai, Delhi, Chennai, or Kolkata interview week, pick the $5 (~₹423) 2-Credit Trial Pack or $15 (~₹1,268) 10-Credit Intensive Pack (or $39 for 30 credits, Starter $19/mo, Pro $49/mo). Use code VISAIN10 at checkout for 10% OFF.",
      bullets: [
        "No forced auto-renewing subscription on one-time credit packs",
        "International Visa/Mastercard debit & credit cards accepted via Stripe",
        "Shareable readiness scores if preparing alongside parents or counselors",
      ],
      cta: {
        label: "Compare Credit Packs & Plans",
        href: "/pricing",
        location: "in_usa_benefits_pricing",
      },
    },
    principles: [
      {
        number: "01",
        title: "Clean INR Lakhs-to-USD Conversion",
        detail:
          "Pair Indian amounts (₹35 Lakhs SBI loan, ₹28 Lakhs ITR income) with approximate USD figures so officers verify Form I-20 or trip math without mental friction.",
      },
      {
        number: "02",
        title: "Liquid Funds vs. CA Net-Worth Sheets",
        detail:
          "Lead with sanctioned loans, salary Form-16/ITRs, and liquid bank savings/FDs rather than immovable real-estate valuations.",
      },
      {
        number: "03",
        title: "Specific India Career ROI",
        detail:
          "Connect U.S. graduate skills to concrete engineering, R&D, finance, or healthcare roles in Bengaluru, Hyderabad, Mumbai, NCR, or Chennai.",
      },
      {
        number: "04",
        title: "Bilingual Comfort for Parents",
        detail:
          "Let B1/B2 parents rehearse in Hindi, Punjabi, or Bengali first so travel dates, U.S. child visa status, and Indian return ties stay 100% consistent.",
      },
    ],
  },
  educationalDeepDive: {
    eyebrow: "India Document-to-Speech Playbook",
    title: "How U.S. Officers in India Cross-Check Your Forms Orally",
    subtitle:
      "Remember: VAC (OFC) collects fingerprints and photos, while the Consulate window tests spoken credibility against your DS-160 and petition forms.",
    documentMatrixTitle: "Indian Applicant Spoken Alignment Matrix",
    documentMatrix: [
      {
        visaTrack: "F-1 Student (MS / MBA / BS)",
        primaryForms: "DS-160 • Form I-20 • Loan Sanction • 3-Yr ITR",
        spokenAlignmentFocus:
          "Admits comparison, 2–3 exact syllabus courses, sanctioned loan lender & amount (Credila/SBI/Prodigy/MPOWER), co-applicant ITR income, and India return role.",
        typicalDuration: "2 – 3.5 min",
      },
      {
        visaTrack: "B1/B2 Parents & Family Visitors",
        primaryForms: "DS-160 • Child's I-797 / I-20 / Green Card Copy",
        spokenAlignmentFocus:
          "U.S. child's city, employer/university, and exact visa status; crisp 2–4 week trip purpose; pension, business, property management, or family back in India.",
        typicalDuration: "90 sec – 2.5 min",
      },
      {
        visaTrack: "B1/B2 Salaried & GST Business Travelers",
        primaryForms: "DS-160 • Form-16 / ITR • Leave NOC / Conference Invite",
        spokenAlignmentFocus:
          "Current company tenure, monthly INR salary matching DS-160, exact U.S. client meeting or holiday itinerary, and scheduled office return date.",
        typicalDuration: "90 sec – 3 min",
      },
      {
        visaTrack: "H-1B & L-1 Petition Workers",
        primaryForms: "DS-160 • Form I-797 • Certified LCA • Degree Transcripts",
        spokenAlignmentFocus:
          "Specialty occupation technical duties, direct petitioner reporting line, client-site worksite address & LCA wage match, and prior U.S. status compliance.",
        typicalDuration: "2 – 4 min",
      },
    ],
    mistakesTitle: "High-Frequency Mistakes at Indian Consulates Caught Early",
    commonMistakes: [
      {
        mistake: "Quoting total 2-year degree cost when asked for the first-year Form I-20 figure—or forgetting the exact merit scholarship amount.",
        fix: "Memorize the exact 12-month Form I-20 breakdown (tuition + living minus scholarship) and state your net year-one funding source cleanly.",
      },
      {
        mistake: "Reciting generic 'flexible curriculum and practical exposure' lines shared in student WhatsApp/Telegram groups.",
        fix: "Name two actual department courses or labs and tie them directly to a project you built during your B.Tech or Indian work tenure.",
      },
      {
        mistake: "Entering annual CTC on the DS-160 monthly income box—or stating gross annual package orally when asked for monthly net/gross INR pay.",
        fix: "Review your submitted DS-160 monthly INR figure beforehand and clarify monthly vs. annual INR income calmly if there was any rounding.",
      },
      {
        mistake: "Parents saying they are travelling for 6 months to 'help with a newborn baby' on a B-2 tourist visa.",
        fix: "Frame family visits around short, joyful family time while emphasizing that the U.S. hosts have their own childcare arrangements and parents have active commitments in India.",
      },
    ],
    rubricTitle: "4-Pillar Consular Readiness Scoring",
    rubricDimensions: [
      {
        name: "Clarity & Brevity",
        weightNote: "2–3 Sentences",
        focus: "Rewards direct 12–20 second answers without coaching-center clichés or rambling.",
      },
      {
        name: "DS-160 & Petition Match",
        weightNote: "Fact Consistency",
        focus: "Checks spoken INR income, employer history, U.S. relatives, and dates against your profile.",
      },
      {
        name: "Section 214(b) Home Ties",
        weightNote: "India Return Logic",
        focus: "Scores concrete Indian career progression, business duties, and immediate family anchors.",
      },
      {
        name: "Financial Credibility",
        weightNote: "Loan + ITR Math",
        focus: "Verifies transparent command of education loans, liquid savings/FDs, and sponsor ITR affordability.",
      },
    ],
    languageCallout: {
      title: "Preparing Parents in Hindi?",
      description:
        "Explore our dedicated Hindi Voice Simulator (/visa-interview-preparation-in-hindi) featuring Devanagari Hindi + Hinglish + English B1/B2 Q&A scripts for Indian parents.",
    },
  },
  productShowcase: {
    eyebrow: "Inside the Simulator",
    title: "Practice on Laptop, Android, or iPhone Across India—Zero App Bloat",
    subtitle:
      "Every session replicates real consular questioning, generates a complete spoken transcript, and tracks your score trajectory across repeat rehearsals.",
    highlights: [
      "1 Free 3-Minute Diagnostic session before spending a single rupee",
      "$5 (~₹423) 2-Credit Trial & $15 (~₹1,268) 10-Credit Pack (save 10% with VISAIN10)",
      "Dedicated tracks for F-1, B1/B2, H-1B/L-1, plus UK, Canada, Australia & Schengen",
      "Cross-check your DS-160 answers with our 15-Field Consistency Guide",
    ],
    screens: [
      {
        id: "in-report",
        label: "Readiness Rubric",
        title: "4-Pillar Score & Line-by-Line Rewrites",
        caption:
          "See instant feedback on education loan clarity, DS-160 alignment, and concise delivery after every practice call.",
        src: "/media/screenshots/visaprep-report.webp",
        alt: "VisaPrepAI 4-pillar readiness scorecard and suggested answer improvements",
      },
      {
        id: "in-setup-hi",
        label: "Multilingual Setup",
        title: "English, Hindi, Punjabi & Bengali Support",
        caption:
          "Switch seamlessly between English consular drills and native-language rehearsal for family applicants.",
        src: "/media/screenshots/visaprep-setup-hi.webp",
        alt: "VisaPrepAI multilingual interview configuration wizard",
      },
      {
        id: "in-room",
        label: "Live Voice Window",
        title: "Adaptive Two-Way Consular Voice AI",
        caption:
          "Experience dynamic follow-ups whenever an answer leaves financial or timeline ambiguity.",
        src: "/media/screenshots/visaprep-interview-room.webp",
        alt: "VisaPrepAI live voice mock interview room",
      },
    ],
    primaryCta: {
      label: "Start Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "in_usa_showcase_primary",
    },
    secondaryCta: {
      label: "15-Field DS-160 Check Guide",
      href: "/ds-160-interview-consistency-guide",
      location: "in_usa_showcase_ds160",
    },
  },
  faq: {
    eyebrow: "India US Visa Prep FAQs",
    heading: "US Consulate Interview Preparation FAQs for Indian Applicants",
    subtitle:
      "Clear answers on consulate differences, education loan questions, Hindi interpreters for parents, and INR pricing.",
    items: [
      {
        q: "Does VisaPrepAI cover interviews for Hyderabad, Mumbai, New Delhi, Chennai, and Kolkata?",
        a: "Yes. While Hyderabad handles massive F-1 and H-1B volumes, Chennai leads employment petition processing, and Mumbai, New Delhi, and Kolkata see broad B1/B2 and student mixes, all five U.S. posts apply identical federal adjudication rules. VisaPrepAI prepares you for rapid 90-second to 3.5-minute window questioning at any Indian post.",
      },
      {
        q: "How should Indian F-1 students explain HDFC Credila, SBI, Prodigy Finance, or MPOWER education loans?",
        a: "State your exact first-year Form I-20 cost, subtract any scholarship, and name the sanctioned lender and loan amount (in INR Lakhs and approximate USD) alongside your co-applicant's annual ITR income and liquid FD/savings buffer. Avoid quoting illiquid house/land CA valuations as tuition cash.",
      },
      {
        q: "Can my parents practice in Hindi before their B1/B2 interview in Mumbai, Delhi, or Hyderabad?",
        a: "Yes. VisaPrepAI supports live voice practice in Hindi, Punjabi, Bengali, and English. For B1/B2 visitor interviews, Indian consulates generally provide regional-language interpretation on request for non-English-speaking parents, while practicing in Hindi on VisaPrepAI helps parents organize exact dates, child visa details, and Indian return ties clearly.",
      },
      {
        q: "What is the price in Indian Rupees (INR), and how do I use code VISAIN10?",
        a: "You can start free with 1 Free 3-Minute Diagnostic session. One-time packs cost $5 (~₹423 for 2 credits), $15 (~₹1,268 for 10 credits), or $39 (30 credits), and monthly plans are Starter ($19/mo) or Pro ($49/mo). Apply coupon code VISAIN10 at checkout for 10% OFF (exact INR debit reflects your bank's live USD rate).",
      },
      {
        q: "Does VisaPrepAI require my passport number, PAN, Aadhaar, or DS-160 Application ID?",
        a: "No. VisaPrepAI never asks for sensitive government IDs, passport numbers, SEVIS IDs, or bank statements. You configure only general background context for spoken roleplay.",
      },
      {
        q: "Is VisaPrepAI affiliated with the U.S. Embassy in New Delhi or U.S. Consulates in India?",
        a: "No. VisaPrepAI is an independent educational AI voice training platform and has no affiliation with the U.S. Department of State, USCIS, or USTravelDocs India. Practice sessions never guarantee visa approval.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Consulate Slot Booked in India?",
    title: "Rehearse Your US Visa Answers Out Loud Before Interview Week",
    description:
      "Take your 1 Free 3-Minute Diagnostic right now—then drill tough F-1, B1/B2, or H-1B follow-ups with $5 (~₹423) or $15 (~₹1,268) credit packs using code VISAIN10 (10% OFF).",
    primaryCta: {
      label: "Start Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "in_usa_final_primary",
    },
    secondaryCta: {
      label: "Hindi Prep for Parents",
      href: "/visa-interview-preparation-in-hindi",
      location: "in_usa_final_hindi",
    },
    reassurancePoints: [
      "1 Free 3-Min Diagnostic",
      "Code VISAIN10 saves 10%",
      "Web, Android & iPhone browser ready",
    ],
    backgroundImageSrc: "/marketing/cta_airplane_sky.webp",
    relatedTracks: [
      {
        href: "/f1-visa",
        label: "US F-1 Student Visa Simulator",
        desc: "Education loans, university fit, ITRs & 214(b) ties",
      },
      {
        href: "/b1-b2-visa",
        label: "US B1/B2 Visitor Visa Simulator",
        desc: "Parents visiting US children, tourism & B-1 business",
      },
      {
        href: "/h1b-visa",
        label: "US H-1B & L-1 Work Visa Simulator",
        desc: "Specialty occupation duties, LCA & client-site clarity",
      },
    ],
    relatedArticles: [
      {
        href: "/blog/us-f1-visa-interview-guide-indian-applicants",
        title: "US F-1 Visa Interview Guide for Indian Applicants (All 5 Posts)",
      },
      {
        href: "/f1-visa-interview-questions",
        title: "25 US F-1 Student Visa Interview Questions & AI Scoring Rubric",
      },
      {
        href: "/ds-160-interview-consistency-guide",
        title: "DS-160 Interview Consistency Guide: 15 Fields Officers Cross-Check",
      },
      {
        href: "/blog/us-b1-b2-visitor-visa-interview-guide-for-parents-urdu-hindi-tips",
        title: "US B1/B2 Visitor Visa Guide for Parents (Urdu & Hindi Tips)",
      },
    ],
    disclaimerText:
      "VisaPrepAI is an independent AI interview training simulator and is not affiliated with the U.S. Embassy New Delhi, U.S. Consulates in Hyderabad, Mumbai, Chennai, or Kolkata, or the U.S. Department of State. Approximate INR values (~₹423 / ~₹1,268) are illustrative references for $5 / $15 USD pricing. We do not provide legal counsel or guarantee visa outcomes.",
  },
};

export default function IndiaUsVisaPreparationPage() {
  return <LandingPageBuilder config={INDIA_US_VISA_CONFIG} />;
}
