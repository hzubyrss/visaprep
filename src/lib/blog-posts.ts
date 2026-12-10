export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  examplePair?: {
    vague: string;
    strong: string;
    whyItWorks: string;
  };
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  category: "US Visas" | "UK & Canada Visas" | "Career Interviews" | "Academic";
  title: string;
  description: string;
  featuredImage: string;
  featuredImageAlt: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  ctaLabel: string;
  ctaHref: string;
  officialSource?: { label: string; url: string };
  keyTakeaways: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
}

export function formatBlogDate(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "us-b1-b2-visa-interview-questions-and-sample-answers",
    category: "US Visas",
    title: "US B1/B2 Visitor Visa Interview Questions & How to Answer Concisely",
    description:
      "Prepare for U.S. B1/B2 tourist and business visa interviews with structured 2-to-3 sentence answers covering travel purpose, itinerary, funding clarity, and home ties.",
    featuredImage: "/images/blog/us-b1-b2-visa-interview-prep.webp",
    featuredImageAlt:
      "Applicant practicing concise spoken answers for a U.S. B1/B2 visitor visa interview on a laptop in a quiet study space",
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-10",
    readingMinutes: 6,
    ctaLabel: "Practice US B1/B2 Questions Out Loud",
    ctaHref: "/visa-interview/usa/b1-b2",
    officialSource: {
      label: "U.S. Department of State — Visitor Visas",
      url: "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html",
    },
    keyTakeaways: [
      "Keep spoken answers direct and factual—usually two to three concise sentences.",
      "State exact travel dates, cities, and funding sources that match your DS-160.",
      "Explain current employment, business obligations, or family ties without reciting memorized scripts.",
    ],
    sections: [
      {
        heading: "Why U.S. Consular Officers Favor Concise Answers",
        paragraphs: [
          "Consular officers at U.S. embassies and consulates conduct many interviews each morning and often evaluate applicants within a couple of minutes. Long, unfocused preambles make it harder to verify the core facts of your trip.",
          "Aim to answer the exact question asked in clear everyday English: state what you are doing in the United States, how long you will stay, who pays for the trip, and what brings you back home.",
        ],
        bullets: [
          "Lead with the direct conclusion before giving brief supporting context.",
          "Ensure travel dates, employer names, and funding sponsors align strictly with your DS-160.",
          "Wait for follow-up questions instead of volunteering unrelated travel history.",
        ],
      },
      {
        heading: "Sample Comparison: Travel Purpose & Sponsorship",
        paragraphs: [
          "Officers routinely ask 'What is the purpose of your trip?' and 'Who is paying for your travel?'. Compare a vague reply with a specific, verifiable explanation:",
        ],
        examplePair: {
          vague:
            "I want to visit New York and maybe see some friends or attend meetings next month.",
          strong:
            "I am attending a 5-day fintech operations conference in Chicago from October 12 to 16. My employer is sponsoring my flights and hotel, and I have approved leave to return to work on October 19.",
          whyItWorks:
            "States a specific event, exact dates, confirmed financial sponsor, and concrete return-to-work date matching the DS-160.",
        },
      },
      {
        heading: "Four Core Topics to Rehearse Before Your Appointment",
        paragraphs: [
          "Rather than memorizing word-for-word scripts that sound rehearsed, practice speaking out loud around these four core areas so your facts remain natural even when follow-up questions vary.",
        ],
        bullets: [
          "Specific Purpose & Itinerary: Exact cities, events, hotel plans, or family occasion.",
          "Financial Self-Sufficiency: Personal salary/savings or named sponsor relationship and role.",
          "Home-Country Ties: Current job tenure, university enrollment, business ownership, or family responsibilities.",
          "Previous International Travel: Honest, brief summaries of past compliant trips.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a B1/B2 visa answer be?",
        a: "Typically 2 to 3 concise sentences per question (about 10 to 20 seconds). If the consular officer wants more detail, they will ask a direct follow-up.",
      },
      {
        q: "Does practicing sample answers guarantee visa approval?",
        a: "No. Practicing helps you communicate truthful details calmly and clearly, while official visa decisions depend solely on statutory eligibility assessed by the U.S. consular officer.",
      },
    ],
  },
  {
    slug: "us-f1-student-visa-interview-complete-guide",
    category: "US Visas",
    title: "US F-1 Student Visa Interview Guide: I-20, University Fit & Return Plans",
    description:
      "Learn how to articulate why you chose your U.S. university, how your tuition on Form I-20 is funded, and how your degree connects to career opportunities at home.",
    featuredImage: "/images/blog/us-f1-student-visa-interview.webp",
    featuredImageAlt:
      "University applicant reviewing Form I-20 details and rehearsing spoken F-1 student visa answers out loud",
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-10",
    readingMinutes: 6,
    ctaLabel: "Practice US F-1 Interview Track",
    ctaHref: "/visa-interview/usa/f1",
    officialSource: {
      label: "U.S. Department of State — Student Visas",
      url: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html",
    },
    keyTakeaways: [
      "Connect specific university faculty, labs, or curriculum electives to your prior education.",
      "Know the exact first-year tuition, living cost breakdown, and funding sponsors listed on your I-20.",
      "Articulate realistic post-graduation career goals in your home market clearly.",
    ],
    sections: [
      {
        heading: "Explaining University Selection Without Generic Buzzwords",
        paragraphs: [
          "Saying 'It is a top-ranked university in America' gives a consular officer no insight into your academic readiness. Officers want to know why that specific curriculum matches your transcripts and prior projects.",
          "Mention two concrete differentiators—such as required core courses, research concentrations, or co-op structure—and briefly note which other schools admitted you if asked.",
        ],
        bullets: [
          "Verify your exact degree title, start date, and program length from your Form I-20.",
          "Summarize your academic background in two clear sentences before tying it to the U.S. syllabus.",
        ],
      },
      {
        heading: "Presenting Funding & Sponsor Clarity Clearly",
        paragraphs: [
          "Be ready to explain who funds your education, their profession or business, liquid savings available, and any merit scholarships or assistantships.",
        ],
        examplePair: {
          vague: "My parents will take care of everything with family savings.",
          strong:
            "My annual estimated cost on the I-20 is $42,000. I received a $10,000 merit scholarship, and my father—a civil engineering contractor—is sponsoring the remaining $32,000 from liquid bank savings and annual business income.",
          whyItWorks:
            "Demonstrates concrete awareness of I-20 figures, scholarship offset, and sponsor financial capacity.",
        },
      },
    ],
    faqs: [
      {
        q: "Do F-1 applicants need to carry physical documents cleanly organized?",
        a: "While consular officers primarily evaluate your oral interview alongside DS-160 and SEVIS data, bring your valid passport, Form I-20, SEVIS fee receipt, transcripts, and sponsor financial proof in case an officer requests verification.",
      },
      {
        q: "Can I practice F-1 questions in Urdu first before switching to English?",
        a: "Yes. On VisaPrep you can clarify your logic in your native language and then switch immediately to English since F-1 university interviews require English readiness.",
      },
    ],
  },
  {
    slug: "uk-student-route-credibility-interview-guide",
    category: "UK & Canada Visas",
    title: "UK Student Route Credibility Interview Guide: What UKVI Checks",
    description:
      "Understand what UK Visas and Immigration (UKVI) evaluates during Student Route credibility interviews—including CAS verification, course knowledge, and maintenance funds.",
    featuredImage: "/images/blog/uk-student-route-credibility.webp",
    featuredImageAlt:
      "Prospective UK university student practicing spoken UKVI credibility interview responses over a video-style microphone setup",
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-10",
    readingMinutes: 6,
    ctaLabel: "Practice UK Visa Credibility Track",
    ctaHref: "/visa-interview/uk",
    officialSource: {
      label: "GOV.UK — Student & Visitor Visas",
      url: "https://www.gov.uk/browse/visas-immigration",
    },
    keyTakeaways: [
      "Know your Confirmation of Acceptance for Studies (CAS), campus city, and core degree modules.",
      "Demonstrate independent research into tuition fees and UKVI maintenance fund rules.",
      "Avoid scripted phrasing—answer follow-ups naturally in clear spoken English.",
    ],
    sections: [
      {
        heading: "Focus of a UKVI Credibility Interview",
        paragraphs: [
          "UK Visas and Immigration (UKVI) uses credibility interviews to confirm that Student Route applicants genuinely intend to study at their sponsoring UK institution and possess the academic and English readiness to succeed.",
          "Interviewers frequently probe module names, assessment methods (exams vs coursework), accommodation distance from campus, and how you compared UK universities against options in your home country.",
        ],
        bullets: [
          "Review your university course webpage so you can name 3–4 core modules in plain words.",
          "Verify exact tuition balance already paid and remaining fees shown on your CAS.",
          "Explain any study gaps or field changes honestly and logically.",
        ],
        examplePair: {
          vague:
            "I want to study MSc Management in London because UK degrees are respected worldwide and I heard the campus is good.",
          strong:
            "I am enrolling in the one-year MSc Supply Chain Management at Leeds after three years in logistics operations. I chose this program for its Quantitative Operations and Global Procurement modules, and my first-year £19,500 tuition deposit is partially paid with family savings held in our designated account.",
          whyItWorks:
            "Connects prior work history to named modules on the degree syllabus while stating concrete CAS tuition figures clearly.",
        },
      },
      {
        heading: "UK Standard Visitor Interviews & Return Ties",
        paragraphs: [
          "For Standard Visitor applicants asked clarifying questions, focus on travel dates, exact UK itinerary, where you will stay, who funds flights and daily living costs, and employment or family commitments bringing you home.",
          "State total trip expenditure in relation to your regular monthly income rather than offering vague assurances about family support.",
        ],
        bullets: [
          "Carry hotel reservations or host invitation details consistent with your online form.",
          "Give direct return-to-work or academic term resumption dates at your home institution.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are UK Student Route interviews always live in person?",
        a: "Many UKVI credibility interviews take place over remote video or audio call via an official appointment center or caseworker workflow, making clear spoken mic practice especially valuable.",
      },
      {
        q: "What if an interviewer asks me why I picked the UK over Canada or the U.S.?",
        a: "Focus concisely on practical academic differences—such as one-year taught master's duration, specific accredited syllabus modules, or alignment with your prior degree—without reciting marketing slogans.",
      },
    ],
  },
  {
    slug: "canada-study-permit-trv-interview-preparation",
    category: "UK & Canada Visas",
    title: "Canada Study Permit & Visitor Visa (TRV) Interview Readiness Checklist",
    description:
      "Prepare for IRCC clarification interviews and CBSA Port-of-Entry border questions with aligned study plans, Letter of Acceptance details, and proof-of-funds clarity.",
    featuredImage: "/images/blog/canada-study-permit-trv-interview.webp",
    featuredImageAlt:
      "Applicant rehearsing Canada Study Permit and CBSA Port-of-Entry spoken interview questions cleanly from a calm study desk",
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-10",
    readingMinutes: 6,
    ctaLabel: "Practice Canada Visa Interview",
    ctaHref: "/visa-interview/canada",
    officialSource: {
      label: "IRCC Canada — Visit & Study Guidance",
      url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html",
    },
    keyTakeaways: [
      "Keep spoken answers consistent with your Letter of Acceptance (LOA) and Statement of Purpose (SOP).",
      "Prepare concise explanations for tuition receipts, GIC/liquid savings, and sponsor income.",
      "Practice calm, factual answers for CBSA Port-of-Entry arrival questioning upon landing.",
    ],
    sections: [
      {
        heading: "IRCC Eligibility Interviews & Border Arrival Screening",
        paragraphs: [
          "Although many Canadian Study Permit and Temporary Resident Visa (TRV) applications are assessed on written documentation, IRCC officers may schedule an interview when study progression or ties require clarification—and every traveler speaks live with CBSA officers at the Canadian Port of Entry.",
          "Practicing your explanation aloud ensures your dates, Designated Learning Institution (DLI) name, accommodation address, and return plans stay crisp without hesitation.",
        ],
        bullets: [
          "Be ready to summarize your program at your Designated Learning Institution (DLI) in two sentences.",
          "Know first-year tuition paid, living expense funding, and return airfare or home employment details.",
        ],
        examplePair: {
          vague:
            "I am landing in Toronto to study college for two years and my cousin has a house near campus.",
          strong:
            "I am beginning a two-year Post-Graduate Diploma in Data Analytics at Humber Polytechnic this September. My first-year tuition receipt is paid, I hold GIC living funds alongside family bank support, and I have confirmed student housing three kilometers from campus.",
          whyItWorks:
            "Presents the exact DLI name, program length, verified tuition/living funds, and accommodation logistics expected at CBSA inspection.",
        },
      },
      {
        heading: "Connecting Academic Progression to Career Outcomes Home",
        paragraphs: [
          "When study plans follow an unrelated undergraduate degree or several years of employment, explain the logical bridge clearly in spoken English so it aligns with your written Study Plan.",
        ],
        bullets: [
          "Explain how the diploma or master's fills a concrete technical skill gap required by employers in your home country.",
          "Keep post-study plans consistent with realistic industry roles rather than broad statements.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does VisaPrep help with Canadian border arrival questions too?",
        a: "Yes. Our Canada practice scenarios cover both Study Permit / TRV eligibility discussions and concise Port-of-Entry arrival screening prompts.",
      },
      {
        q: "Should my spoken summary match my submitted Statement of Purpose (SOP)?",
        a: "Yes. Keep dates, sponsor names, tuition figures, and career goals fully aligned with your written IRCC submission so nothing sounds contradictory.",
      },
    ],
  },
  {
    slug: "star-method-job-interview-answers-with-examples",
    category: "Career Interviews",
    title: "How to Structure Clear STAR Method Answers Without Sounding Scripted",
    description:
      "Master behavioral and technical follow-up questions across Software Engineering, Nursing, Finance, and Marketing using focused Situation-Task-Action-Result storytelling.",
    featuredImage: "/images/blog/star-method-job-interview.webp",
    featuredImageAlt:
      "Working professional practicing structured STAR method job interview answers in front of a laptop camera",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-10",
    readingMinutes: 6,
    ctaLabel: "Practice Career Interviews",
    ctaHref: "/job-interview",
    keyTakeaways: [
      "Spend 20% of your time on Situation & Task, 60% on concrete personal Actions, and 20% on measurable Results.",
      "Speak in first-person ('I designed', 'I reconciled') rather than vague 'we did everything' phrasing.",
      "Rehearse answering follow-up 'why did you choose that approach?' probes calmly.",
    ],
    sections: [
      {
        heading: "Why Many Candidates Lose Marks in Behavioral Interviews",
        paragraphs: [
          "Strong candidates often spend two full minutes explaining company background before reaching what they actually built, decided, or resolved. Interviewers score individual ownership and measurable impact.",
          "Using STAR (Situation, Task, Action, Result) as a spoken pacing guardrail—rather than a rigid memorized script—keeps every story under 90 seconds while inviting productive technical or leadership follow-ups.",
        ],
        examplePair: {
          vague:
            "Our checkout service was slow during peak sales, so the team optimized database queries and customers were happier.",
          strong:
            "During Black Friday prep, checkout API p95 latency spiked to 2.8 seconds (S/T). I profiled slow SQL joins, introduced a covering composite index plus read-through Redis caching, and rolled out load tests in staging (A). Peak checkout latency dropped to 310ms with zero timeouts across 18,000 orders (R).",
          whyItWorks:
            "Quantifies the initial bottleneck, clarifies personal technical ownership, and closes with verifiable metrics.",
        },
      },
      {
        heading: "Preparing for Trade-Off & Cross-Functional Follow-Ups",
        paragraphs: [
          "Expect hiring managers to dig deeper once your STAR summary ends—especially around alternative options you rejected, stakeholder pushback, or mistakes you corrected afterward.",
          "Keep a crisp one-sentence reflection ready on what you would measure or simplify earlier next time.",
        ],
        bullets: [
          "Anchor technical answers around concrete latency, accuracy, compliance, or cost metrics.",
          "For Nursing and Healthcare roles, emphasize patient safety protocols and interdisciplinary escalation.",
          "For Finance and Marketing panels, cite reconciliation accuracy, margin impact, or attribution clarity.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I practice using a real job posting I want to apply for?",
        a: "Yes. VisaPrep includes a Custom Interview Builder where you paste your target role title, seniority, and job description to practice tailored behavioral and technical voice questions.",
      },
      {
        q: "How many STAR stories should I prepare before an interview loop?",
        a: "Prepare four to five versatile core stories covering problem solving, cross-team conflict, a missed deadline or error, and measurable delivery so you can adapt naturally to varied behavioral prompts.",
      },
    ],
  },
  {
    slug: "university-admissions-scholarship-interview-guide",
    category: "Academic",
    title: "Preparing for University Admissions & Scholarship Panel Interviews",
    description:
      "Communicate academic motivation, research curiosity, community leadership, and long-term impact clearly in undergraduate, graduate, and fellowship panels.",
    featuredImage: "/images/blog/university-admissions-scholarship-panel.webp",
    featuredImageAlt:
      "Graduate applicant practicing university admissions and scholarship panel answers aloud in a quiet library setting",
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-10",
    readingMinutes: 6,
    ctaLabel: "Practice Academic & Panel Tracks",
    ctaHref: "/academic-interview",
    keyTakeaways: [
      "Explain genuine intellectual curiosity using concrete books, labs, projects, or clinical cases you have pursued.",
      "Connect scholarship funding directly to measurable skills you will apply after graduating.",
      "Prepare thoughtful closing questions that reflect familiarity with the department.",
    ],
    sections: [
      {
        heading: "Bridging Past Initiative to Future Contribution",
        paragraphs: [
          "Admissions committees and scholarship panels look past transcripts to see how you think out loud when challenged politely. Whether applying for undergraduate admissions, an MBA, or a master's fellowship, anchor your answers in concrete evidence from coursework or internships.",
        ],
        bullets: [
          "Avoid vague statements like 'I want to help society'—describe the specific problem domain and skillset you plan to build.",
          "Practice pausing briefly to structure answers into 2–3 clear points under conversational pressure.",
        ],
        examplePair: {
          vague:
            "I want a Chevening-style leadership scholarship because I love sustainability and want to make a positive difference.",
          strong:
            "Over two years auditing municipal water pumping energy at our utility, I saw aging sensors waste 18% peak electricity. I am applying for the MSc Energy Systems track to master smart-grid telemetry modeling and scale low-cost diagnostics across provincial water boards at home.",
          whyItWorks:
            "Combines hands-on problem evidence with a concrete technical skillset from the target degree and clear local impact.",
        },
      },
      {
        heading: "Handling Unexpected Academic Ethics & Analytical Prompts",
        paragraphs: [
          "Many graduate and scholarship interviews pose hypothetical dilemmas—for example, how you balance conflicting research findings or limited civic budgets. Acknowledge trade-offs plainly before stating your reasoned view.",
        ],
        bullets: [
          "Ask a brief clarifying question if a panel scenario intentionally omits constraints.",
          "Keep two thoughtful questions ready about research seminars, fieldwork cohorts, or interdisciplinary labs.",
        ],
      },
    ],
    faqs: [
      {
        q: "What academic scenarios can I simulate on VisaPrep?",
        a: "You can rehearse university admissions interviews, scholarship panels, F-1/Student Route credibility interviews, and graduate thesis methodology Q&A.",
      },
      {
        q: "Does academic practice cover both graduate and undergraduate admissions?",
        a: "Yes. You can configure degree level, target university track, and interviewer questioning style inside the Academic & Custom setup.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
