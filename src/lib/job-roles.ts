export interface JobRoleComparison {
  question: string;
  weakExample: string;
  strongApproach: string;
  whyItWorks: string;
}

export interface JobRoleRubricDimension {
  name: string;
  weightNote: string;
  focus: string;
}

export interface JobRoleFaq {
  q: string;
  a: string;
}

export interface JobRoleData {
  title: string;
  seoTitle: string;
  field: string;
  summary: string;
  heroImage: string;
  aeoDirectAnswer: string;
  competencies: string[];
  sampleQuestions: string[];
  answerComparisons: JobRoleComparison[];
  commonMistakes: string[];
  rubricDimensions: JobRoleRubricDimension[];
  faqs: JobRoleFaq[];
}

export const CURATED_JOB_ROLES: Record<string, JobRoleData> = {
  "software-engineer": {
    title: "Software Engineer Interview Practice",
    seoTitle: "Software Engineer Interview Practice",
    field: "Software Development and IT",
    summary:
      "Rehearse system design trade-offs, production debugging walkthroughs, API architecture, and STAR behavioral stories with an AI hiring manager.",
    heroImage: "/hero/practice-software-interview.webp",
    aeoDirectAnswer:
      "In spoken software engineering interviews, hiring managers evaluate how clearly you reason through technical trade-offs, diagnose production failures, and take individual ownership under ambiguity. Strong candidates avoid reciting buzzwords or hiding behind vague team statements; instead, they define the constraint, compare two viable architectural options, justify their choice with concrete latency, reliability, or maintainability metrics, and explain post-incident safeguards calmly. Disciplined pacing lets interviewers probe your technical depth naturally.",
    competencies: [
      "System Design & Scalability Trade-offs",
      "Debugging & Root-Cause Investigation",
      "API & Database Reliability",
      "Cross-Functional Technical Alignment (STAR)",
    ],
    sampleQuestions: [
      "Walk me through a complex system or feature you designed end-to-end. What trade-offs did you make?",
      "Tell me about a high-impact production incident you helped diagnose and permanently prevent.",
      "How do you handle schema migrations or backward compatibility on an active production API?",
      "Describe a disagreement with a senior engineer or product manager and how you aligned on data.",
    ],
    answerComparisons: [
      {
        question:
          "Tell me about a high-impact production incident you helped diagnose and permanently prevent.",
        weakExample:
          "Our payment service went down during a release last year and customers could not check out. The team looked at the logs, found a database lock issue, and rolled back the code. Afterward we added some alerts so it would not happen again.",
        strongApproach:
          "After a Tuesday deployment, payment webhook latency jumped from 180ms to 9 seconds, failing 14% of checkout callbacks (Situation). As the on-call engineer, I needed to restore throughput and isolate the regression quickly (Task). Using query execution plans, I traced the stall to an unindexed foreign-key migration locking the orders table; I disabled the rollout via feature flag, reverted the migration, and added a zero-downtime backfill script plus automated lock-timeout checks in CI (Action). Recovery took 18 minutes, and zero lock-related incidents occurred over the next two quarters (Result).",
        whyItWorks:
          "Separates personal engineering ownership ('I traced', 'I reverted') from team context, pinpoints the exact technical root cause, and pairs rapid mitigation with a lasting CI guardrail.",
      },
      {
        question:
          "Walk me through a complex system or feature you designed end-to-end. What trade-offs did you make?",
        weakExample:
          "I built a notification microservice using Kafka and containers because microservices scale better than a monolith and keep everything decoupled for future growth.",
        strongApproach:
          "We needed to send 250,000 daily transactional emails and SMS alerts without slowing core checkout APIs (Situation/Task). I compared running a dedicated Kafka cluster against a Postgres-backed worker queue; because our four-person backend team lacked dedicated infrastructure bandwidth, I chose the transactional queue with idempotency keys and exponential backoff, keeping architecture simple until throughput required partitioning (Action). That avoided premature operational overhead, kept p99 API latency under 120ms, and handled a 3x seasonal traffic spike cleanly (Result).",
        whyItWorks:
          "Justifies architectural choices against real throughput and team maintenance constraints instead of chasing buzzwords, backed by concrete latency and volume metrics.",
      },
    ],
    commonMistakes: [
      "Using 'we' throughout behavioral answers so the interviewer cannot tell what code, debugging, or design decision you personally owned.",
      "Jumping straight into tool names ('we used Redis and Kubernetes') without stating throughput, consistency, or failure-mode constraints first.",
      "Spending three minutes on product background and leaving less than thirty seconds for the architectural trade-off or measurable result.",
      "Getting defensive during follow-up probes instead of acknowledging edge cases or what you would simplify in hindsight.",
    ],
    rubricDimensions: [
      {
        name: "Problem Framing & Constraint Clarity",
        weightNote: "Core signal",
        focus:
          "Whether you clarify scale, failure modes, and business constraints before proposing an architecture or root-cause fix.",
      },
      {
        name: "Technical Depth & Trade-Off Reasoning",
        weightNote: "High weight",
        focus:
          "How convincingly you weigh competing options across latency, reliability, and operational complexity rather than naming frameworks.",
      },
      {
        name: "Individual Ownership (First-Person STAR)",
        weightNote: "High weight",
        focus:
          "Clear separation between broader team context and the exact code, debugging, or cross-team alignment steps you executed.",
      },
      {
        name: "Spoken Conciseness & Follow-Up Poise",
        weightNote: "Supporting signal",
        focus:
          "Delivering structured 60-to-90 second replies and adapting calmly when the interviewer challenges assumptions.",
      },
    ],
    faqs: [
      {
        q: "Are technical follow-up questions calibrated to seniority?",
        a: "Yes. You can configure Beginner, Realistic, or Advanced difficulty to practice either foundational engineering explanations or deeper distributed-system trade-offs.",
      },
      {
        q: "Can I use my real stack or job description instead?",
        a: "Yes—launch the Custom Interview Builder from your dashboard to paste your exact stack, target company requirements, and role description.",
      },
      {
        q: "How long should a spoken software engineering STAR answer be?",
        a: "Aim for 60 to 90 seconds on your initial response—about 15 seconds for situation and task, 45 seconds for your personal technical actions, and 15 seconds for measurable results—leaving time for deeper follow-ups.",
      },
    ],
  },
  nurse: {
    title: "Registered Nurse Interview Practice",
    seoTitle: "Registered Nurse Interview Practice",
    field: "Healthcare and Nursing",
    summary:
      "Prepare for clinical triage scenarios, patient-safety protocols, empathetic family communication, and hospital panel interviews out loud.",
    heroImage: "/hero/practice-nurse-interview.webp",
    aeoDirectAnswer:
      "During registered nurse interviews, nurse managers evaluate safe clinical prioritization, disciplined adherence to escalation protocols, and calm communication with patients, families, and physicians. Rather than offering general statements about caring deeply, strong candidates walk step-by-step through assessment cues, ABC or acuity triage decisions, closed-loop handoff checks, and patient stabilization outcomes. Practicing aloud helps you keep a steady, reassuring tone while structuring high-pressure ward scenarios in clear English.",
    competencies: [
      "Clinical Triage & Prioritization Under Pressure",
      "Patient Safety & Escalation Protocols",
      "Compassionate Patient & Family Communication",
      "Multidisciplinary Teamwork",
    ],
    sampleQuestions: [
      "Describe a shift where multiple patients needed urgent care simultaneously. How did you prioritize safely?",
      "Tell me about a time you comforted an anxious patient or family member and built trust.",
      "How have you escalated a subtle change in a patient's vital signs before an emergency occurred?",
      "Walk me through how you catch medication or handoff errors during busy ward transitions.",
    ],
    answerComparisons: [
      {
        question:
          "Describe a shift where multiple patients needed urgent care simultaneously. How did you prioritize safely?",
        weakExample:
          "Our ward was really busy one evening and three patients called at the same time. I stayed calm, worked with the charge nurse, and made sure everyone got their medications and care before shift change.",
        strongApproach:
          "During an evening med-surg shift covering five patients, one post-op patient reported acute shortness of breath while a second needed scheduled pain medication and a third asked for discharge paperwork (Situation). I had to address airway risk immediately without delaying safe care for the others (Task). Using ABC prioritization, I assessed the dyspneic patient first—finding SpO2 at 88%—applied ordered supplemental oxygen, escalated to the resident via SBAR, and asked the charge nurse to update the awaiting family while I rechecked vitals (Action). Oxygen saturation stabilized at 95% within ten minutes, and pain rounds stayed on schedule (Result).",
        whyItWorks:
          "Demonstrates concrete acuity-based triage (ABC), structured SBAR physician escalation, safe delegation, and clear patient stabilization.",
      },
      {
        question:
          "Tell me about a time you comforted an anxious patient or family member and built trust.",
        weakExample:
          "A patient's daughter was very upset about waiting for test results, so I listened to her, told her not to worry, and assured her the doctors were doing everything they could.",
        strongApproach:
          "An elderly patient's family grew distressed when a delayed CT scan pushed back surgical clearance (Situation). I needed to lower their anxiety and rebuild trust through transparent updates without overpromising exact times (Task). I stepped into a quiet space, validated their concern, explained the radiology queue delay in plain non-jargon language, and committed to returning every 30 minutes with verified updates from the imaging coordinator (Action). The family thanked our team for the clarity, and the patient remained calm through prep and recovery (Result).",
        whyItWorks:
          "Replaces vague reassurance ('don't worry') with active empathy, plain-language clinical explanation, and dependable follow-through.",
      },
    ],
    commonMistakes: [
      "Answering triage questions with vague phrases like 'I stay calm under pressure' instead of naming vital signs, acuity order, or safety checks.",
      "Omitting closed-loop communication, SBAR escalation, or appropriate delegation to charge nurses and care technicians.",
      "Relying on dense medical jargon when explaining how you reassure anxious patients or explain care instructions to families.",
      "Skipping the specific verification step—such as five-rights medication checks or bedside handoff—that prevented a clinical error.",
    ],
    rubricDimensions: [
      {
        name: "Clinical Safety & Acuity Prioritization",
        weightNote: "Critical signal",
        focus:
          "Accurate sequencing of airway, breathing, circulation, and unstable patient warning signs ahead of routine ward tasks.",
      },
      {
        name: "Structured Escalation & Handoff Discipline",
        weightNote: "High weight",
        focus:
          "Consistent use of SBAR escalation, medication verification protocols, and clear interdisciplinary coordination.",
      },
      {
        name: "Empathetic, Plain-Language Communication",
        weightNote: "High weight",
        focus:
          "Warm, respectful tone that translates clinical updates clearly for stressed patients and family caregivers.",
      },
      {
        name: "Composure & Pacing Under Pressure",
        weightNote: "Supporting signal",
        focus:
          "Steady vocal delivery and concise 60-to-90 second story flow during rapid clinical follow-up questions.",
      },
    ],
    faqs: [
      {
        q: "Does VisaPrep test communication tone as well as clinical sequence?",
        a: "Yes. Your readiness feedback reviews clarity, calm pacing, structured reasoning, and clear empathy alongside clinical prioritization.",
      },
      {
        q: "Can international nursing candidates rehearse here?",
        a: "Yes—practice calmly in spoken English across ward handoff, patient escalation, and behavioral hospital interview prompts.",
      },
      {
        q: "Should I name frameworks like ABC or SBAR explicitly in my answers?",
        a: "Yes. Mentioning ABC triage or SBAR escalation briefly signals structured clinical judgment—provided you immediately illustrate how you applied it with concrete vital signs, actions, and outcomes.",
      },
    ],
  },
  "digital-marketing": {
    title: "Digital Marketing & SEO Specialist Interview Practice",
    seoTitle: "Digital Marketing & SEO Interview Prep",
    field: "Sales and Marketing",
    summary:
      "Practice technical SEO root-cause audits, search intent strategy, content attribution, and proving marketing ROI to hiring stakeholders.",
    heroImage: "/hero/practice-finance-marketing.webp",
    aeoDirectAnswer:
      "Hiring managers interviewing digital marketing and SEO candidates look for structured diagnostic thinking, commercial prioritization, and honest attribution reasoning. Instead of listing generic tactics or vanity impressions, strong candidates systematically isolate crawling, indexing, intent mismatch, and conversion bottlenecks, then connect experiments to qualified leads, pipeline velocity, or customer acquisition efficiency. Spoken practice sharpens how you defend organic roadmaps to executives and align smoothly with engineering and content teams.",
    competencies: [
      "Technical SEO & Crawl Diagnostics",
      "Search Intent & Content Architecture",
      "Analytics, Attribution & Pipeline ROI",
      "Engineering & Content Stakeholder Alignment",
    ],
    sampleQuestions: [
      "How do you diagnose a sudden 30% drop in non-branded organic traffic for a SaaS website?",
      "Share an SEO initiative you led from keyword strategy through measurable pipeline impact.",
      "How do you defend organic content investments to executives who prefer immediate paid ad attribution?",
      "Walk through how you prioritize crawl budget, canonical tags, and Core Web Vitals fixes with engineers.",
    ],
    answerComparisons: [
      {
        question:
          "How do you diagnose a sudden 30% drop in non-branded organic traffic for a SaaS website?",
        weakExample:
          "First I check Google Analytics and Search Console to see which pages dropped, look at our backlinks, update some title tags, and publish fresh blog posts to recover rankings.",
        strongApproach:
          "I separate measurement issues, technical regressions, and SERP intent shifts before editing content (Situation/Task). First, I cross-check GA4 organic sessions against Search Console clicks to rule out tracking breakage, then segment by page template and query type. Next, I audit recent code deploys for unintended noindex tags, canonical overwrites, or robots.txt changes while checking algorithm timing (Action). In a prior B2B SaaS audit, template segmentation isolated a release that stripped self-referencing canonicals across 180 comparison pages; restoring them recovered lost non-branded demo traffic within four weeks (Result).",
        whyItWorks:
          "Follows a clear diagnostic funnel—measurement verification, segmentation, deployment audit, and SERP check—grounded in an authentic technical recovery.",
      },
      {
        question:
          "Share an SEO initiative you led from keyword strategy through measurable pipeline impact.",
        weakExample:
          "I did keyword research for our blog, published twenty articles on industry trends, and our overall website traffic grew steadily over six months.",
        strongApproach:
          "Our SaaS blog attracted informational readers who rarely booked product demos (Situation). I needed to redirect organic production toward commercial buyer intent (Task). I reviewed CRM closed-won notes to isolate 14 integration and workflow pain points, built a hub-and-spoke set of comparison and use-case pages with deliberate internal linking, and tracked assisted demo conversions in HubSpot (Action). Within two quarters, those bottom-funnel pages generated 28% of organic SQLs and reduced blended content cost per lead by 34% (Result).",
        whyItWorks:
          "Moves beyond raw pageviews by linking search intent architecture directly to CRM pipeline metrics and acquisition efficiency.",
      },
    ],
    commonMistakes: [
      "Reporting surface metrics like impressions or keyword positions without tying them to sign-ups, qualified pipeline, or payback.",
      "Listing random SEO tactics ('add schema and build links') instead of diagnosing crawlability, indexation, and search intent systematically.",
      "Framing SEO and paid search as competitors rather than explaining how organic data informs paid CAC efficiency and high-CPC coverage.",
      "Ignoring engineering realities—failing to explain how you scope clear tickets and rank technical fixes by traffic impact versus dev effort.",
    ],
    rubricDimensions: [
      {
        name: "Diagnostic & Root-Cause Rigor",
        weightNote: "High weight",
        focus:
          "Logical isolation of analytics tagging errors, technical crawl regressions, SERP shifts, and conversion-rate drops.",
      },
      {
        name: "Commercial & Pipeline Orientation",
        weightNote: "High weight",
        focus:
          "Connecting search intent and campaign execution to SQLs, revenue contribution, or CAC efficiency rather than vanity traffic.",
      },
      {
        name: "Cross-Functional Execution Clarity",
        weightNote: "Core signal",
        focus:
          "Translating technical SEO or campaign requirements into scoped priorities for engineers, writers, and designers.",
      },
      {
        name: "Executive Storytelling & Attribution Honesty",
        weightNote: "Supporting signal",
        focus:
          "Explaining incrementality, compounding payback timelines, and multi-touch attribution limits without overclaiming.",
      },
    ],
    faqs: [
      {
        q: "Does this cover both technical SEO and growth metrics?",
        a: "Yes. Follow-ups probe how you audit indexing/canonicals, structure landing pages, and report conversions using real analytics data.",
      },
      {
        q: "Can I tailor sessions for paid media or B2B marketing?",
        a: "Yes—use the Custom JD Interview Builder to paste any Growth Marketing, Performance Ads, or SEO Lead role description.",
      },
      {
        q: "How should I explain marketing attribution when channels overlap?",
        a: "Acknowledge single-touch limitations openly, then explain how you combine Search Console intent segmentation, CRM source tracking, and controlled page or geo tests to demonstrate incremental pipeline contribution.",
      },
    ],
  },
  "financial-analyst": {
    title: "Financial Analyst (FP&A) Interview Practice",
    seoTitle: "Financial Analyst (FP&A) Interview Prep",
    field: "Banking and Finance",
    summary:
      "Practice variance analysis explanations, three-statement modeling discussions, sensitivity assumptions, and executive FP&A storytelling.",
    heroImage: "/hero/practice-finance-marketing.webp",
    aeoDirectAnswer:
      "In Financial Analyst and FP&A interviews, hiring managers test whether you understand how operational drivers flow through the three financial statements and whether you can turn numbers into crisp business decisions. Strong candidates avoid reading spreadsheet formulas aloud; instead, they decompose variances into price, volume, and mix effects, trace working-capital cash impacts accurately, and frame forecast risks for non-finance leads. Practicing spoken delivery helps you stay concise and credible under rapid follow-up probing.",
    competencies: [
      "Three-Statement Financial Modeling",
      "Margin & Budget Variance Analysis",
      "Forecasting & Sensitivity Testing",
      "Executive Decision Support",
    ],
    sampleQuestions: [
      "Tell me about a time your financial model uncovered an unexpected margin variance or business risk.",
      "How would an operational change in inventory days flow across the income statement, balance sheet, and cash flow?",
      "Walk through how you present an uncomfortable forecast downward revision to business unit leads.",
      "Which revenue and cost assumptions do you stress-test first before an annual budget sign-off?",
    ],
    answerComparisons: [
      {
        question:
          "Tell me about a time your financial model uncovered an unexpected margin variance or business risk.",
        weakExample:
          "Last quarter gross margin came in lower than budget, so I updated our Excel model, checked the accounting numbers, and sent an email to leadership showing the difference.",
        strongApproach:
          "In Q3 close, enterprise gross margin missed plan by 240 basis points even though bookings hit target (Situation). I had 48 hours before board packet lock to isolate the driver and recommend corrective steps (Task). I built a price-volume-mix bridge by customer tier and spotted an unapproved onboarding discount bundle alongside 18% higher cloud hosting cost on mid-market accounts; I partnered with RevOps to tighten discount approvals and modeled a tiered hosting cap (Action). Gross margin recovered 170 basis points the next quarter, and leadership standardized the monthly PVM bridge (Result).",
        whyItWorks:
          "Demonstrates analytical decomposition (price-volume-mix bridge), tight deadline ownership, cross-functional action, and quantified margin recovery.",
      },
      {
        question:
          "How would an operational change in inventory days flow across the income statement, balance sheet, and cash flow?",
        weakExample:
          "If inventory days go up, inventory on the balance sheet increases, cash goes down, and eventually cost of goods sold changes if products do not sell.",
        strongApproach:
          "Assume inventory days rise due to slower sell-through while current-period revenue and COGS stay unchanged. On the income statement, COGS is unaffected immediately unless an obsolescence write-down is required. On the balance sheet, higher inventory increases net working capital. On the cash flow statement, that inventory build appears as an operating cash outflow—reducing free cash flow dollar-for-dollar despite flat net income. Longer term, holding excess stock raises storage expenses and markdown risk.",
        whyItWorks:
          "Walks cleanly through all three statements in logical order, separating immediate working-capital cash drag from downstream P&L risk.",
      },
    ],
    commonMistakes: [
      "Stating 'revenue missed by 5%' without decomposing the variance into volume, unit pricing, product mix, or timing.",
      "Confusing accrual net income with operating cash flow when explaining shifts in inventory, receivables, or deferred revenue.",
      "Listing spreadsheet tabs and Excel shortcuts instead of articulating the core business drivers leadership actually acts on.",
      "Softening uncomfortable forecast misses rather than presenting base, downside, and concrete cost or pricing mitigation levers objectively.",
    ],
    rubricDimensions: [
      {
        name: "Three-Statement & Working-Capital Fluency",
        weightNote: "High weight",
        focus:
          "Accurate verbal walk-throughs of how operational changes flow across P&L, balance sheet, and free cash flow.",
      },
      {
        name: "Variance Decomposition (Price / Volume / Mix)",
        weightNote: "High weight",
        focus:
          "Isolating underlying operational drivers behind budget variances instead of merely restating percentage changes.",
      },
      {
        name: "Assumption Stress-Testing & Risk Framing",
        weightNote: "Core signal",
        focus:
          "Identifying the top sensitive inputs before sign-off and framing base versus downside scenarios transparently.",
      },
      {
        name: "Executive Storytelling & Brevity",
        weightNote: "Supporting signal",
        focus:
          "Synthesizing complex model outputs into clear 60-to-90 second spoken recommendations for non-finance stakeholders.",
      },
    ],
    faqs: [
      {
        q: "Does the simulator challenge vague answers about financial metrics?",
        a: "Yes. If you skip explaining unit economics, variance drivers, or risk sensitivity, the interviewer asks targeted follow-ups.",
      },
      {
        q: "Can I customize it for corporate FP&A vs investment analysis?",
        a: "Yes—paste any target JD in your dashboard to align prompts strictly to corporate finance, treasury, or equity research.",
      },
      {
        q: "How much Excel or SQL detail should I share in a spoken FP&A interview?",
        a: "Keep tool mechanics concise—mention your model or query structure in one sentence, then spend most of your reply explaining the financial drivers, cash impact, and executive decision your work supported.",
      },
    ],
  },
};

export function getCuratedJobRole(slug: string): JobRoleData | undefined {
  return Object.prototype.hasOwnProperty.call(CURATED_JOB_ROLES, slug)
    ? CURATED_JOB_ROLES[slug]
    : undefined;
}
