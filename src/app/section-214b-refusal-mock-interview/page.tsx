import type { Metadata } from "next";
import { LandingPageBuilder } from "@/components/landing/LandingPageBuilder";
import type { LandingPageConfig } from "@/components/landing/types";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "Section 214(b) Visa Refusal Mock Interview Simulator | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Reapplying after a US Section 214(b) visa refusal? Practice 'What has materially changed since your last interview?' out loud with adaptive AI consular roleplay.",
  path: "/section-214b-refusal-mock-interview",
  image: "/images/landing/b1b2-hero-bg.webp",
  imageAlt:
    "US visa re-applicant rehearsing Section 214(b) refusal recovery answers out loud on VisaPrepAI",
});

const SECTION_214B_RECOVERY_CONFIG: LandingPageConfig = {
  canonicalPath: "/section-214b-refusal-mock-interview",
  serviceName: "INA Section 214(b) Refusal Re-Applicant AI Mock Interview Simulator",
  serviceDescription:
    "Dedicated spoken U.S. consular roleplay simulator for B1/B2 and F-1 re-applicants overcoming a prior INA Section 214(b) refusal—drilling material circumstance changes, non-defensive composure, and updated DS-160 alignment.",
  serviceType: "AI US Visa Section 214(b) Re-Applicant Practice Simulator",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "United States Visas", href: "/visa-interview/usa" },
    { label: "Section 214(b) Refusal Mock Interview" },
  ],
  hero: {
    variant: "editorial",
    badge: "INA Section 214(b) Re-Applicant Track • B1/B2 & F-1 Second Attempt",
    title: "Overcoming a Section 214(b) Refusal Starts With Answering One Question Right",
    description:
      "When you return to a U.S. consular window after a prior INA Section 214(b) refusal, the officer already sees the previous adjudication notes on screen. Rehearse crisp, non-defensive spoken answers to 'What has materially changed since your last interview?'—aligned 100% with your updated DS-160.",
    primaryCta: {
      label: "Start Free 3-Min 214(b) Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "214b_hero_primary",
    },
    secondaryCta: {
      label: "Read 214(b) Recovery Guide",
      href: "/blog/how-to-prepare-after-section-214b-us-visa-refusal",
      location: "214b_hero_guide",
    },
    benefits: [
      "Drills 'What materially changed?'",
      "Eliminates defensive blame phrasing",
      "Updated DS-160 consistency check",
    ],
    imageSrc: "/images/landing/b1b2-hero-bg.webp",
    imageAlt:
      "Composed U.S. visa re-applicant rehearsing second-attempt answers with AI consular feedback",
    imageBadge: "Re-Applicant Consular Mode",
    floatingPrompt: {
      eyebrow: "Re-Applicant Opening Probe",
      question:
        "I see you were refused under Section 214(b) eight months ago. What has materially changed in your circumstances since your last interview?",
      metricLabel: "214(b) Rubric Focus",
      metricValue: "Material Change • Zero Defensiveness • DS-160 Match",
      statusLabel: "Skeptical Probe Active",
    },
  },
  sectionOrder: [
    "trust",
    "editorialIntro",
    "interactiveAnswerLab",
    "subTracks",
    "howItWorks",
    "benefits",
    "educationalDeepDive",
    "productShowcase",
    "faq",
    "finalCta",
  ],
  trustItems: [
    {
      eyebrow: "Skeptical Pacing",
      title: "Prior-Note Follow-Up Probes",
      detail: "Simulates officers testing whether you genuinely strengthened your profile or simply rebooked a slot.",
      icon: "mic",
    },
    {
      eyebrow: "Tone Coaching",
      title: "Zero Defensive Blame",
      detail: "Flags phrases that criticize the previous officer ('she didn't look at my papers') and rewrites them factually.",
      icon: "shield",
    },
    {
      eyebrow: "Form Comparison",
      title: "Old vs. Updated DS-160 Logic",
      detail: "Helps you explain legitimate updates in salary, university choice, sponsor, or travel dates without sounding fabricated.",
      icon: "chart",
    },
    {
      eyebrow: "Flexible Rehearsal",
      title: "Free Diagnostic + $5 / $15 Packs",
      detail: "Test your baseline free in 3 minutes, then drill 10 full re-applicant rounds for $15 (no recurring commitment).",
      icon: "clock",
    },
  ],
  editorialIntro: {
    eyebrow: "What INA Section 214(b) Actually Means",
    title: "Why Rebooking Immediately With the Same Spoken Story Leads to a Repeat Refusal",
    lead: "An INA Section 214(b) refusal is not a permanent ban—it means that during your brief window conversation, the officer was not convinced your temporary purpose, financial credibility, or home-country ties outweighed statutory immigrant-intent presumptions.",
    paragraphs: [
      "Every prior DS-160 and brief consular case note remains visible in the system on your next attempt. Reapplying three weeks later with an identical profile—or dramatically altering your DS-160 job title and trip purpose just to 'look stronger'—triggers immediate credibility concerns.",
      "Successful re-applicants separate two things clearly: (1) verifiable material changes since the prior interview (new career promotion, stronger F-1 admit/scholarship, seasoned financial liquidity, international travel compliance, or completed academic milestones), and (2) concise communication of critical facts that were rushed or misunderstood last time.",
    ],
    imageSrc: "/images/landing/usa-embassy-prep-editorial.webp",
    imageAlt:
      "Applicant comparing previous and updated DS-160 details before practicing a second-attempt U.S. visa interview",
    imageCaption:
      "Calmly contrasting your prior application date with concrete professional, academic, or financial milestones sets an authoritative tone in the first 15 seconds.",
    imagePosition: "left",
    quickFacts: [
      { label: "Statutory Standard", value: "INA Section 214(b) Non-Immigrant Presumption" },
      { label: "Decisive Opening Prompt", value: "\"What has changed since your last refusal?\"" },
      { label: "Biggest Re-Applicant Trap", value: "Blaming the prior officer or altering DS-160 history" },
      { label: "Recommended Pack", value: "Free 3-Min Diagnostic -> $15 (10-Credit Intensive)" },
    ],
  },
  interactiveAnswerLab: {
    eyebrow: "Section 214(b) Re-Applicant Answer Lab",
    title: "Weak vs. Strong Second-Attempt Responses Under Consular Pressure",
    subtitle:
      "Click each re-applicant scenario below to see why defensive or cosmetic excuses fail—and how factual change framing earns fresh consideration.",
    practiceCta: {
      label: "Drill These 214(b) Prompts by Voice",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "214b_answer_lab_cta",
    },
    scenarios: [
      {
        id: "b1b2-what-changed",
        category: "B1/B2 Re-Applicant (What Changed?)",
        question: "You were refused a B1/B2 visa 11 months ago. What has changed since then?",
        officerContext:
          "The new officer wants concrete, objective developments—never an argument that the previous officer made a mistake.",
        weakAnswer:
          "\"Honestly nothing was wrong last time—the previous officer didn't check my bank statement or property papers and rejected me in 30 seconds.\"",
        weakIssue:
          "Directly criticizes a fellow consular officer, admits zero material change in circumstances, and leans back on unread paper documents.",
        strongAnswer:
          "\"Over the past 11 months I was promoted to Engineering Manager leading 14 staff with a 35% salary increase, completed business trips to Dubai and Singapore returning on schedule, and shortened this U.S. trip to a focused 9-day Austin vendor summit tied to my team's Q3 rollout.\"",
        whyItWorks:
          "Presents three verifiable milestones (promotion + higher income, clean third-country travel history, and a tighter trip scope) with zero defensiveness.",
        idealPacing: "15–19 seconds",
      },
      {
        id: "f1-refusal-recovery",
        category: "F-1 Student Second Attempt",
        question: "Why were you refused an F-1 visa last intake, and what is different this semester?",
        officerContext:
          "For F-1 re-applicants, officers check whether you upgraded academic fit and financial clarity or merely swapped to another random Form I-20.",
        weakAnswer:
          "\"I was very nervous last semester so I changed my university from Texas to Ohio and added my uncle as an extra sponsor.\"",
        weakIssue:
          "Lateral school-hopping without academic logic plus adding a distant relative sponsor makes the second application look weaker than the first.",
        strongAnswer:
          "\"Last Fall I deferred after my refusal, gained nine months of full-time cloud-security experience, and earned admission to George Mason University with a $10,000 merit scholarship—while replacing an informal family pledge with a sanctioned $38,000 education loan co-signed by my father.\"",
        whyItWorks:
          "Demonstrates earned work progression, upgraded academic selectivity + merit aid, and formalized institutional funding.",
        idealPacing: "16–20 seconds",
      },
      {
        id: "communication-freeze",
        category: "Clarifying a Prior Nervous Misstatement",
        question: "Your previous interview was only four months ago. Why reapply so soon?",
        officerContext:
          "If a genuine milestone occurred—or you froze on a key financial/purpose question—own your communication gap calmly without inventing fake life changes.",
        weakAnswer:
          "\"My travel agent told me luck depends on the counter window, so I decided to try again before my conference.\"",
        weakIssue:
          "Framing visa adjudication as 'window luck' signals zero self-awareness and invites an immediate repeat refusal.",
        strongAnswer:
          "\"Since January, our company signed a formal U.S. distribution agreement where I oversee technical onboarding, and during my first interview I failed to clarify that my employer—not I personally—is funding all five days of headquarters training in Chicago under our corporate contract.\"",
        whyItWorks:
          "Pairs a real business milestone with calm personal accountability for an unclear first-interview explanation.",
        idealPacing: "15–19 seconds",
      },
      {
        id: "ds160-diff",
        category: "Updated DS-160 Comparison Probe",
        question: "Your new DS-160 lists a higher monthly income and shorter stay than your previous form. Why?",
        officerContext:
          "Officers compare old and new DS-160 entries side by side to ensure numbers weren't artificially inflated after a refusal.",
        weakAnswer:
          "\"Last time the cyber-cafe agent filled out rough numbers, so this time I updated everything properly.\"",
        weakIssue:
          "Blaming an unnamed form-filling agent undermines your legal signature on the prior DS-160.",
        strongAnswer:
          "\"My monthly salary rose from $1,450 to $1,950 following my annual April appraisal reflected on my current payroll tax filings, and I narrowed my itinerary from four weeks to 11 days of approved leave during our mid-year project window.\"",
        whyItWorks:
          "Grounds every DS-160 change in an auditable timeline event (April appraisal + approved employer leave window).",
        idealPacing: "14–18 seconds",
      },
    ],
  },
  subTracks: {
    eyebrow: "Connect to Your Core Visa Simulator",
    title: "Pair 214(b) Recovery Drills With Your Exact Visa & DS-160 Check",
    subtitle:
      "After mastering your 'What changed?' opening, validate every supporting pillar across your visa category.",
    items: [
      {
        code: "B1/B2 Re-App",
        title: "US B1/B2 Visitor & Business Simulator",
        desc: "Tighten itinerary realism, self-funding clarity, U.S. relative disclosures, and active employment/business ties.",
        href: "/b1-b2-visa",
        formsNote: "Updated DS-160 • Return Ties",
        ctaLabel: "Practice B1/B2 Track",
      },
      {
        code: "F-1 Re-App",
        title: "US F-1 Student Visa Simulator",
        desc: "Drill curriculum specificity, upgraded scholarship/loan math, gap justification, and post-graduation home-country career ROI.",
        href: "/f1-visa",
        formsNote: "New Form I-20 • Sponsor Math",
        ctaLabel: "Practice F-1 Track",
      },
      {
        code: "DS-160 Check",
        title: "15-Field DS-160 Spoken Consistency Guide",
        desc: "Audit all 15 DS-160 fields officers compare between your prior submission, your new DS-160, and your live spoken answers.",
        href: "/ds-160-interview-consistency-guide",
        formsNote: "Educational Cross-Check",
        ctaLabel: "Read 15-Field Guide",
      },
      {
        code: "214(b) Guide",
        title: "In-Depth Section 214(b) Editorial Guide",
        desc: "Understand when to wait before reapplying vs. when a material milestone justifies booking a fresh U.S. Embassy appointment.",
        href: "/blog/how-to-prepare-after-section-214b-us-visa-refusal",
        formsNote: "Step-by-Step Recovery",
        ctaLabel: "Read Full Article",
      },
    ],
  },
  howItWorks: {
    eyebrow: "Re-Applicant Simulation Workflow",
    title: "How to Stress-Test Your Second Attempt on VisaPrepAI",
    subtitle:
      "Flag your prior refusal during profile setup so the AI consular officer opens and follows up like a real second-attempt window.",
    cta: {
      label: "Run Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "214b_how_it_works_cta",
    },
    steps: [
      {
        stepNumber: "01",
        shortTitle: "Enable Prior Refusal",
        title: "Configure Your Visa Class & Prior 214(b) Context",
        description:
          "Select US B1/B2 or F-1, note your prior refusal context and updated funding/career profile—without uploading refusal slips, passport numbers, or DS-160 barcodes.",
        durationNote: "~60 seconds",
        bullets: [
          "1 Free 3-Minute Diagnostic included on signup",
          "Privacy-safe setup—zero sensitive ID numbers",
        ],
        screenshotSrc: "/media/screenshots/visaprep-setup.webp",
        screenshotAlt: "VisaPrepAI profile setup for a Section 214(b) visa re-applicant",
      },
      {
        stepNumber: "02",
        shortTitle: "Face Skeptical Follow-Ups",
        title: "Answer Live Voice Probes Without Freezing or Rambling",
        description:
          "Practice delivering your 'What changed?' answer in under 20 seconds while the AI officer tests updated dates, sponsor math, and home-country anchors.",
        durationNote: "3–8 min live voice",
        bullets: [
          "Catches defensive phrasing and over-explaining in real time",
          "Supports English plus 10 warm-up languages (Urdu, Hindi & more)",
        ],
        screenshotSrc: "/media/screenshots/visaprep-interview-room.webp",
        screenshotAlt: "VisaPrepAI live voice interview simulator testing 214(b) follow-ups",
      },
      {
        stepNumber: "03",
        shortTitle: "Measure Improvement",
        title: "Inspect Your 4-Pillar Rubric & Track Multi-Round Progress",
        description:
          "Compare transcripts across sessions using the $5 (2-Credit Trial) or $15 (10-Credit Intensive) pack until every answer is calm, factual, and consistent.",
        durationNote: "Instant scorecard",
        bullets: [
          "Line-by-line rewrites for weak or defensive sentences",
          "One-time packs ($5, $15, $39) or Starter $19/mo & Pro $49/mo",
        ],
        screenshotSrc: "/media/screenshots/visaprep-report.webp",
        screenshotAlt: "VisaPrepAI 4-pillar readiness report highlighting 214(b) answer strength",
      },
    ],
  },
  benefits: {
    eyebrow: "Re-Applicant Discipline",
    title: "Four Rules Every Section 214(b) Re-Applicant Must Master Out Loud",
    subtitle:
      "Second attempts succeed through composure, transparency, and verifiable progress—never tricks or window shopping.",
    featured: {
      badge: "High-Intensity Practice",
      title: "10 Full Re-Applicant Voice Simulations for $15",
      description:
        "Start with 1 Free 3-Minute Diagnostic to hear where your current explanation sounds defensive or vague. Then use the $5 1-Interview Trial Pack (2 Credits) or $15 10-Credit Pack (10 Credits) to rehearse every tough follow-up angle before paying another $185 MRV embassy fee.",
      bullets: [
        "Tests B1/B2, F-1, and J-1 refusal-recovery angles",
        "Flags contradictions between past history and new travel plans",
        "Works 24/7 on desktop and mobile browsers",
      ],
      cta: {
        label: "View Credit Packs ($5 & $15)",
        href: "/pricing",
        location: "214b_benefits_pricing",
      },
    },
    principles: [
      {
        number: "01",
        title: "Disclose Prior Refusals 100% Truthfully",
        detail:
          "Always declare every prior U.S. refusal accurately on your DS-160 and orally—officers already see your complete adjudication record.",
      },
      {
        number: "02",
        title: "Zero Blame Toward the Previous Officer",
        detail:
          "Own the conversation respectfully and pivot straight to concrete, verifiable changes since your previous interview date.",
      },
      {
        number: "03",
        title: "Lead With Objective Milestones",
        detail:
          "Highlight measurable career tenure, income growth, formalized education loans/scholarships, completed degrees, or narrower trip purpose.",
      },
      {
        number: "04",
        title: "Keep Old & New DS-160 Facts Coherent",
        detail:
          "Ensure every updated entry on your new DS-160 reflects real chronological progress rather than sudden, unexplained story reversals.",
      },
    ],
  },
  educationalDeepDive: {
    eyebrow: "214(b) Readiness Matrix",
    title: "Evaluating Whether Your Profile Change & Spoken Story Align",
    subtitle:
      "Review how consular officers weigh changes across visa tracks—and what red flags VisaPrepAI eliminates during rehearsal.",
    documentMatrixTitle: "Section 214(b) Re-Applicant Alignment Matrix",
    documentMatrix: [
      {
        visaTrack: "B1/B2 Salaried / Business Re-Applicant",
        primaryForms: "Prior DS-160 vs. New DS-160",
        spokenAlignmentFocus:
          "Promotion or longer company tenure, verifiable tax/salary growth, tighter 7–14 day itinerary, and third-country travel compliance.",
        typicalDuration: "2 – 3.5 min",
      },
      {
        visaTrack: "F-1 Student Re-Applicant",
        primaryForms: "Updated Form I-20 • Loan / Scholarship • DS-160",
        spokenAlignmentFocus:
          "Stronger curriculum fit or merit scholarship, formalized bank education loan vs. informal sponsor, post-refusal work/research activity, and home career ROI.",
        typicalDuration: "2.5 – 4 min",
      },
      {
        visaTrack: "Parents / Family Visit Re-Applicant",
        primaryForms: "Updated DS-160 • Host Legal Status",
        spokenAlignmentFocus:
          "Shorter, milestone-specific stay (e.g., 3 weeks instead of 6 months), clear self-funding or DS-160-matched sponsorship, and active daily duties at home.",
        typicalDuration: "90 sec – 3 min",
      },
    ],
    mistakesTitle: "Second-Attempt Traps Caught by VisaPrepAI",
    commonMistakes: [
      {
        mistake: "Opening with 'Nothing really changed, I just didn't get a chance to show my documents last time.'",
        fix: "Identify concrete career, financial, academic, or itinerary improvements—and articulate your core tie in sentence one without waiting for a document request.",
      },
      {
        mistake: "Switching from B-2 tourist purpose to a vague 'business conference' weeks later without genuine professional nexus.",
        fix: "Keep your travel purpose authentic to your actual occupation and wait to reapply until genuine circumstances support the trip.",
      },
      {
        mistake: "Delivering a 60-second nervous speech trying to preempt every possible objection at once.",
        fix: "Answer the officer's exact question in 2 to 3 calm sentences (15–20 seconds) and let natural follow-ups unfold.",
      },
      {
        mistake: "Blaming a travel agent or typist for mistakes on your previous DS-160.",
        fix: "Clarify factual updates transparently using real timeline dates (promotions, graduations, appraisals) rather than shifting blame.",
      },
    ],
    rubricTitle: "How VisaPrepAI Scores 214(b) Re-Applicant Readiness",
    rubricDimensions: [
      {
        name: "Clarity & Composure",
        weightNote: "Non-Defensive Tone",
        focus: "Ensures calm, concise 2–3 sentence replies even under skeptical opening questions.",
      },
      {
        name: "Consistency",
        weightNote: "DS-160 Continuity",
        focus: "Checks that updated timeline, income, and purpose align logically without contradiction.",
      },
      {
        name: "Home Ties",
        weightNote: "Strengthened 214(b) Anchors",
        focus: "Measures how concretely you articulate upgraded career, business, or family obligations at home.",
      },
      {
        name: "Financial Credibility",
        weightNote: "Auditable Funding",
        focus: "Evaluates transparent command of seasoned income, sanctioned loans, scholarships, or trip budgets.",
      },
    ],
  },
  productShowcase: {
    eyebrow: "Inside Re-Applicant Practice",
    title: "Hear Your Own Transcript Before Risking Another $185 Visa Fee",
    subtitle:
      "Inspect real product screens showing how VisaPrepAI flags defensive wording, vague timelines, and weak home-tie explanations.",
    highlights: [
      "1 Free 3-Minute Diagnostic session before buying credits",
      "$5 Trial Pack (2 Credits) & $15 10-Credit Pack (10 Credits)",
      "Instant 4-pillar transcript scoring + suggested 2-sentence rewrites",
      "Works across desktop, Android & iPhone browsers",
    ],
    screens: [
      {
        id: "214b-report",
        label: "4-Pillar Rubric",
        title: "Pinpoints Defensive or Vague Phrasing",
        caption:
          "See line-by-line feedback on your 'What changed?' answer and compare progress across repeat runs.",
        src: "/media/screenshots/visaprep-report.webp",
        alt: "VisaPrepAI readiness scorecard for a Section 214(b) re-applicant",
      },
      {
        id: "214b-voice",
        label: "Live Voice Probe",
        title: "Realistic Second-Attempt Consular Roleplay",
        caption:
          "Practice staying composed when an AI consular officer probes prior refusal timelines and DS-160 updates.",
        src: "/media/screenshots/visaprep-interview-room.webp",
        alt: "VisaPrepAI live voice interview simulator screen",
      },
      {
        id: "214b-setup",
        label: "Fast Setup",
        title: "Tailored B1/B2 & F-1 Re-Applicant Profiles",
        caption:
          "Configure your visa track and funding updates in 60 seconds with zero passport numbers.",
        src: "/media/screenshots/visaprep-setup.webp",
        alt: "VisaPrepAI guided interview setup wizard",
      },
    ],
    primaryCta: {
      label: "Start Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "214b_showcase_primary",
    },
    secondaryCta: {
      label: "Check 15 DS-160 Fields",
      href: "/ds-160-interview-consistency-guide",
      location: "214b_showcase_ds160",
    },
  },
  faq: {
    eyebrow: "Section 214(b) Re-Applicant FAQs",
    heading: "US Visa Refusal & Re-Application Preparation FAQs",
    subtitle:
      "Straightforward educational guidance on INA Section 214(b), reapplication timing, and how spoken AI practice helps.",
    items: [
      {
        q: "How soon should I reapply after a Section 214(b) US visa refusal?",
        a: "While U.S. regulations allow reapplying at any time with a new DS-160 and MRV fee, the U.S. Department of State advises reapplying only when you can demonstrate significant, verifiable changes in your professional, academic, financial, or personal circumstances—or present compelling facts not effectively communicated previously.",
      },
      {
        q: "Does the new consular officer see why I was refused under 214(b) last time?",
        a: "Yes. Consular officers have immediate access to your prior DS-160 forms and brief adjudication notes from previous interviews. Always be 100% honest about prior refusals and ensure any updates on your new DS-160 reflect genuine chronological developments.",
      },
      {
        q: "How does VisaPrepAI help me prepare for 'What has changed since your last refusal?'",
        a: "VisaPrepAI simulates live spoken consular follow-ups, evaluates whether your answer leads immediately with concrete milestones instead of defensive excuses, checks consistency across your profile, and gives you stronger 2-to-3 sentence phrasing on an instant 4-pillar scorecard.",
      },
      {
        q: "What if nothing major changed in my job, yet I froze out of nervousness in my first interview?",
        a: "Wait until your timeline makes practical sense, never invent artificial changes on your DS-160, and rehearse communicating your genuine existing ties, salary/sponsor figures, and trip scope calmly in 15 seconds so critical facts are never buried under nervous hesitation.",
      },
      {
        q: "How much does re-applicant practice cost on VisaPrepAI?",
        a: "You get 1 Free 3-Minute Diagnostic session upon sign-in. One-time packs are $5 (2 Credits), $15 (10 Credits), and $39 (30 Credits), alongside optional Starter ($19/mo) and Pro ($49/mo) subscriptions.",
      },
      {
        q: "Can VisaPrepAI overturn a 214(b) refusal or guarantee approval on my next attempt?",
        a: "No. Section 214(b) refusals have no formal appeal, and VisaPrepAI is an independent educational communication simulator unaffiliated with the U.S. government. Only a U.S. consular officer can adjudicate a new visa application.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Preparing a Stronger Second Attempt?",
    title: "Test Your 'What Changed?' Answer Out Loud Before Booking Your Slot",
    description:
      "Take your 1 Free 3-Minute Diagnostic now—and use our 4-pillar scorecard to replace defensive nerves with calm, factual clarity.",
    primaryCta: {
      label: "Start Free 3-Min Diagnostic",
      href: "/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa",
      location: "214b_final_primary",
    },
    secondaryCta: {
      label: "Compare Credit Packs",
      href: "/pricing",
      location: "214b_final_pricing",
    },
    reassurancePoints: [
      "1 Free 3-Min Diagnostic",
      "$5 Trial & $15 Intensive Packs",
      "Zero passport or case numbers needed",
    ],
    backgroundImageSrc: "/marketing/cta_airplane_sky.webp",
    relatedTracks: [
      {
        href: "/b1-b2-visa",
        label: "US B1/B2 Visitor Simulator",
        desc: "Itinerary clarity, funding & home-return ties",
      },
      {
        href: "/f1-visa",
        label: "US F-1 Student Simulator",
        desc: "University fit, Form I-20 math & post-study plans",
      },
      {
        href: "/ds-160-interview-consistency-guide",
        label: "15-Field DS-160 Consistency Guide",
        desc: "Cross-check spoken answers against your DS-160",
      },
    ],
    relatedArticles: [
      {
        href: "/blog/how-to-prepare-after-section-214b-us-visa-refusal",
        title: "How to Prepare After a Section 214(b) US Visa Refusal (Complete Guide)",
      },
      {
        href: "/us-visa-interview-preparation-pakistan",
        title: "US Visa Interview Preparation in Pakistan (Islamabad & Karachi)",
      },
      {
        href: "/us-visa-interview-preparation-india",
        title: "US Visa Interview Practice in India (All 5 Consulates)",
      },
      {
        href: "/ai-visa-mock-interview",
        title: "AI Visa Mock Interview vs. $300–$450+ Human Coaching Comparison",
      },
    ],
    disclaimerText:
      "VisaPrepAI is an independent educational AI communication simulator and is not affiliated with the U.S. Department of State, USCIS, or any U.S. Embassy. We do not provide immigration legal advice or guarantee visa approval on reapplication.",
  },
};

export default function Section214bRefusalMockInterviewPage() {
  return <LandingPageBuilder config={SECTION_214B_RECOVERY_CONFIG} />;
}
