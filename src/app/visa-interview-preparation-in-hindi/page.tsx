import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Globe2,
  Languages,
  MessageCircle,
  Mic,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { LandingFaqSection } from "@/components/landing/LandingFaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "Visa Interview Preparation in Hindi (हिंदी में वीज़ा इंटरव्यू तैयारी) | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Practice US B1/B2, UK & Canada visa interview questions in live Hindi voice (हिंदी + Hinglish + English). Built for Indian parents, sponsors & first-time travelers from $5 (~₹423).",
  path: "/visa-interview-preparation-in-hindi",
  image: "/hero/practice-us-b1b2.jpg",
  imageAlt:
    "Indian parents and travelers practicing US, UK, and Canada visa interview answers in live Hindi voice on VisaPrepAI",
});

interface HindiScriptSample {
  id: string;
  tag: string;
  officerEnglish: string;
  officerHindi: string;
  weakNote: string;
  strongHindi: string;
  strongHinglish: string;
  strongEnglish: string;
  coachingTip: string;
}

const HINDI_SCRIPT_SAMPLES: HindiScriptSample[] = [
  {
    id: "parents-h1b-visit",
    tag: "US B1/B2 • Parents Visiting H-1B / F-1 Child",
    officerEnglish: "What is the purpose of your trip to the USA, and how long will you stay?",
    officerHindi: "आप अमेरिका किस उद्देश्य से जा रहे हैं और वहाँ कितने दिन रुकेंगे?",
    weakNote:
      "Avoid open-ended stays like 'हम बेटी के पास पाँच-छह महीने रहेंगे, वहाँ बच्चों की देखभाल में मदद करेंगे' (5–6 months for childcare triggers 214(b) & unauthorized-work concerns).",
    strongHindi:
      "गुड मॉर्निंग ऑफिसर। हम अपने बेटे से मिलने और उसकी यूनिवर्सिटी ग्रेजुएशन सेरेमनी में शामिल होने के लिए 22 दिनों के लिए बोस्टन जा रहे हैं। 28 मई को हमारी वापसी है क्योंकि जयपुर में मेरी होलसेल गारमेंट शॉप और हमारे बुज़ुर्ग माता-पिता हैं।",
    strongHinglish:
      "Good morning Officer. Hum apne bete se milne aur uski university graduation ceremony mein shamil hone ke liye 22 dinon ke liye Boston ja rahe hain. 28 May ko hamari wapsi hai kyunki Jaipur mein meri wholesale garment shop aur hamare buzurg mata-pita hain.",
    strongEnglish:
      "Good morning, Officer. We are traveling to Boston for 22 days to visit our son and attend his university graduation ceremony. We return on May 28 because I run my wholesale garment shop and care for my elderly parents in Jaipur.",
    coachingTip:
      "Names exact destination (Boston), clear milestone event, modest 22-day trip, fixed return date, and daily obligations in India.",
  },
  {
    id: "child-visa-status",
    tag: "Child's US Status & Employer Verification",
    officerEnglish: "What does your son or daughter do in America, and what is their visa status?",
    officerHindi: "आपका बेटा या बेटी अमेरिका में क्या करते हैं और वे किस वीज़ा पर हैं?",
    weakNote:
      "Parents often say 'वह आईटी कंपनी में जॉब करता है, वीज़ा का नाम याद नहीं है'—blanking on H-1B vs. F-1 OPT vs. Green Card creates unnecessary hesitation.",
    strongHindi:
      "हमारी बेटी सिएटल में माइक्रोसॉफ्ट में सीनियर सॉफ्टवेयर इंजीनियर है और वह पिछले तीन साल से H-1B वर्क वीज़ा पर वहाँ काम कर रही है।",
    strongHinglish:
      "Hamari beti Seattle mein Microsoft mein Senior Software Engineer hai aur woh pichle teen saal se H-1B work visa par wahan kaam kar rahi hai.",
    strongEnglish:
      "Our daughter is a Senior Software Engineer at Microsoft in Seattle and has worked there on an H-1B work visa for the past three years.",
    coachingTip:
      "Crisp 1-sentence command of city, employer, job title, and exact U.S. immigration status.",
  },
  {
    id: "sponsor-itr-funding",
    tag: "Trip Funding & DS-160 Payer Consistency",
    officerEnglish: "Who is sponsoring this visit, and what is your annual income in India?",
    officerHindi: "इस यात्रा का खर्च कौन उठा रहा है और भारत में आपकी वार्षिक आय क्या है?",
    weakNote:
      "Never switch payers at the window! If your DS-160 says 'Self', do not say 'मेरा बेटा टिकट भेज रहा है'—or vice versa.",
    strongHindi:
      "हमारे DS-160 फॉर्म के अनुसार यात्रा का पूरा खर्च हम स्वयं उठा रहे हैं। मेरी वार्षिक ITR आय 18 लाख रुपये है और हमारे बैंक खाते व FD में 24 लाख रुपये की बचत है, जबकि अमेरिका में हम बेटी के अपार्टमेंट में रुकेंगे।",
    strongHinglish:
      "Hamare DS-160 form ke anusar yatra ka poora kharch hum swayam utha rahe hain. Meri varshik ITR aay 18 Lakh rupaye hai aur hamare bank khate va FD mein 24 Lakh rupaye ki bachat hai, jabki America mein hum beti ke apartment mein rukenge.",
    strongEnglish:
      "Matching our DS-160, we are self-funding our flights and trip expenses. My annual ITR income is ₹18 Lakhs with ₹24 Lakhs in liquid bank savings and FDs, while staying at our daughter's apartment.",
    coachingTip:
      "Aligns directly with the DS-160 payer box and pairs real ITR income with liquid savings.",
  },
  {
    id: "india-return-ties",
    tag: "Section 214(b) Home Ties in India",
    officerEnglish: "Both of your children are in the U.S.—what brings you back to India on time?",
    officerHindi: "आपके बच्चे अमेरिका में हैं—आप समय पर भारत वापस क्यों लौटेंगे?",
    weakNote:
      "Generic lines like 'भारत हमारा देश है, हमें अमेरिका में मन नहीं लगेगा' sound unconvincing without concrete duties or assets.",
    strongHindi:
      "इंदौर में मेरी अपनी GST-रजिस्टर्ड फार्मा डिस्ट्रीब्यूशन फर्म है जिसमें आठ कर्मचारी काम करते हैं, और जून के पहले हफ्ते में हमारी सालाना ऑडिट व सप्लाई रिन्यूअल की जिम्मेदारी मेरी है।",
    strongHinglish:
      "Indore mein meri apni GST-registered pharma distribution firm hai jismein aath karmchari kaam karte hain, aur June ke pehle hafte mein hamari salana audit va supply renewal ki zimmedari meri hai.",
    strongEnglish:
      "I actively manage my GST-registered pharma distribution firm in Indore with eight employees, and I must return by the first week of June for our annual audit and supplier renewals.",
    coachingTip:
      "Even when adult children live abroad, active business operations, staff payroll, pension/community roles, or dependent relatives in India anchor timely departure.",
  },
];

const CONSULATE_LANGUAGE_GUIDE = [
  {
    title: "US B1/B2 Visitor Interviews (Delhi, Mumbai, Hyderabad, Chennai, Kolkata)",
    badge: "Hindi Interpreter Support Available",
    detail:
      "Indian parents, homemakers, and business owners applying for B1/B2 visitor visas do not need to force memorized English sentences. You can politely request a Hindi interpreter at the U.S. Consulate window—and rehearsing in Hindi on VisaPrepAI teaches you to answer in 2 crisp sentences so nothing gets lost in translation.",
  },
  {
    title: "Warm Up in Hindi -> Switch to Simple Conversational English",
    badge: "Confidence Builder for First-Time Travelers",
    detail:
      "Many applicants understand English well but feel anxious speaking aloud under pressure. Practicing 2 rounds in Hindi organizes your dates, INR figures, and DS-160 facts calmly before running 2–3 rounds in simple, natural English.",
  },
  {
    title: "UK Visitor, Canada Super Visa / TRV & Family Sponsorship Prep",
    badge: "US • UK • Canada • Schengen Tracks",
    detail:
      "Prepare parents and family sponsors for airport border officer questions (CBP / CBSA / UK Border Force) or embassy credibility calls by drilling clear itinerary, return-ticket, and host contact answers in Hindi.",
  },
];

const HINDI_FAQS = [
  {
    q: "क्या मेरे माता-पिता अमेरिका का B1/B2 वीज़ा इंटरव्यू हिंदी में दे सकते हैं? (Can my parents give their US B1/B2 interview in Hindi?)",
    a: "Yes. At the U.S. Embassy in New Delhi and U.S. Consulates across Mumbai, Hyderabad, Chennai, and Kolkata, B1/B2 visitor visa applicants who are more comfortable in Hindi can politely ask for a Hindi interpreter at the window. Consular officers prefer honest, concise Hindi answers over memorized English scripts that collapse on follow-up questions. (Note: F-1 student and H-1B work visa applicants must interview in English.)",
  },
  {
    q: "How does VisaPrepAI's live Hindi AI Visa Officer work?",
    a: "Simply choose Hindi (हिंदी) during the 60-second setup on visaprepai.com. Our AI Visa Officer asks realistic consular questions out loud in clear Hindi, listens to your spoken Hindi or natural Hinglish reply through your phone or laptop mic, asks follow-up questions on vague details, and scores your readiness across 4 pillars.",
  },
  {
    q: "Can H-1B or F-1 children living in the USA set this up for parents in India?",
    a: "Absolutely. Sons and daughters in the U.S., UK, or Canada frequently open an account, add a $5 (~₹423) 4-Credit Trial Pack or $15 (~₹1,268) 10-Credit Intensive Pack, and share the passwordless login code with parents in India so they can practice straight from Chrome on Android or Safari on iPhone.",
  },
  {
    q: "What is the cost in Indian Rupees (INR), and is there a coupon code?",
    a: "Every account starts with 1 Free 3-Minute Diagnostic session. One-time credit packs are $5 (~₹423 for 2 credits), $15 (~₹1,268 for 10 credits), and $39 (30 credits), with optional Starter ($19/mo) and Pro ($49/mo) plans. Use coupon code VISAIN10 at checkout for 10% OFF.",
  },
  {
    q: "Do my parents need to upload their passport, Aadhaar, PAN, or DS-160 PDF?",
    a: "Never. VisaPrepAI is 100% privacy-first and never requests passport numbers, Aadhaar, PAN, or bank documents. You only select general travel purpose and sponsor context.",
  },
  {
    q: "Does VisaPrepAI guarantee US or UK visa approval?",
    a: "No. VisaPrepAI is an independent educational AI voice training platform and is not affiliated with any U.S., UK, or Canadian embassy or government agency. All visa decisions are made solely by consular officers.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "India US Visa Prep",
      item: `${SITE_URL}/us-visa-interview-preparation-india`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Visa Interview Preparation in Hindi",
      item: `${SITE_URL}/visa-interview-preparation-in-hindi`,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HINDI_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Visa Interview Preparation in Hindi (हिंदी में वीज़ा इंटरव्यू की तैयारी)",
  description:
    "Live two-way Hindi and English AI voice visa mock interview simulator for Indian parents visiting H-1B/F-1 children, family sponsors, and first-time B1/B2, UK, and Canada travelers.",
  serviceType: "Multilingual AI Visa Interview Simulator (Hindi & English)",
  url: `${SITE_URL}/visa-interview-preparation-in-hindi`,
  provider: {
    "@type": "Organization",
    name: "VisaPrepAI",
    url: SITE_URL,
  },
  availableLanguage: ["hi", "en", "pa", "bn"],
};

export default function VisaInterviewPreparationInHindiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }}
      />

      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-24 pb-14 sm:pt-28 sm:pb-20">
          <HeroBackgroundBackdrop />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2563EB] hover:underline">
                Home
              </Link>
              <span className="text-slate-300">/</span>
              <Link
                href="/us-visa-interview-preparation-india"
                className="hover:text-[#2563EB] hover:underline"
              >
                India Visa Hub
              </Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Hindi Voice Prep</span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
                  <Languages className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>Live Hindi + Hinglish + English AI Voice Simulator</span>
                </div>

                <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.85rem]">
                  Visa Interview Preparation in Hindi for Indian Parents &amp; First-Time Travelers
                </h1>

                <p
                  lang="hi"
                  className="mt-3 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/75 px-4 py-3 text-base font-bold leading-relaxed text-[#071D45] sm:text-lg"
                >
                  अमेरिका, यूके और कनाडा वीज़ा इंटरव्यू की तैयारी हिंदी में — लाइव AI वीज़ा ऑफिसर के साथ बोलकर आत्मविश्वास बढ़ाएं
                </p>

                <p className="mt-4 max-w-2xl text-[15.5px] leading-7 text-[#475569] sm:text-[17px]">
                  Helping your parents prepare for a US B1/B2 tourist visa in Mumbai, New Delhi,
                  Hyderabad, Chennai, or Kolkata to attend a graduation or visit family? Let them
                  rehearse real spoken follow-up questions in <strong>live Hindi voice</strong> so
                  travel dates, H-1B/F-1 child details, ITR finances, and Indian return ties come
                  out calm and contradiction-free.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                    rel="nofollow"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <Mic className="h-4 w-4" />
                    <span>Start Free 3-Min Hindi Diagnostic</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/demo"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
                  >
                    <span>Watch Live Demo</span>
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-[#0F172A]">
                  {[
                    "1 Free 3-Minute Diagnostic",
                    "$5 (~₹423) 4-Credit Trial Pack",
                    "Code VISAIN10 (10% OFF)",
                    "Zero App Store Download Needed",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 shadow-2xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-[#071D45] p-3 text-white shadow-[0_24px_60px_-18px_rgba(7,29,69,0.45)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px]">
                    <img
                      src="/hero/practice-us-b1b2.jpg"
                      alt="Indian visitor visa applicant practicing Hindi spoken answers on VisaPrepAI"
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D45]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#071D45]/85 px-3 py-1 text-[11px] font-semibold text-sky-200 backdrop-blur">
                      <Sparkles className="h-3.5 w-3.5 text-[#2DD4BF]" />
                      <span>हिंदी लाइव वॉयस सिम्युलेटर</span>
                    </div>
                  </div>

                  <div className="mt-3 rounded-[20px] border border-white/15 bg-white/8 p-4">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      <span>Sample Hindi Consular Prompt</span>
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-emerald-300">
                        Hindi Voice Active
                      </span>
                    </div>
                    <p lang="hi" className="mt-2.5 text-sm font-bold leading-relaxed text-white sm:text-base">
                      &ldquo;आप अमेरिका में किससे मिलने जा रहे हैं, और तीन हफ़्तों बाद भारत वापस लौटने का आपका मुख्य कारण क्या है?&rdquo;
                    </p>
                    <p className="mt-1.5 text-xs text-slate-300">
                      &ldquo;Who are you visiting in the U.S., and what is your primary reason for returning to India after three weeks?&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Consulate Hindi Interpreter Guidance */}
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Users className="h-4 w-4" />
                <span>Hindi Interpreter Rules &amp; Smart Preparation Strategy</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Why Calm, Truthful Hindi Beats Memorized Broken English at B1/B2 Windows
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                One of the most common mistakes Indian parents make is trying to memorize English
                paragraphs written by someone else—and panicking when the officer asks a 5-second
                follow-up question. Here is how to use Hindi practice strategically:
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {CONSULATE_LANGUAGE_GUIDE.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                      {card.badge}
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold text-[#0F172A]">{card.title}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">{card.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Side-by-Side Devanagari Hindi + Hinglish + English Spoken Q&A */}
        <section className="border-b border-[#E2E8F0] bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <MessageCircle className="h-4 w-4" />
                <span>Devanagari Hindi + Hinglish + English Script Bank</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                4 High-Scoring Spoken Q&amp;A Examples for Indian Parents &amp; Family Sponsors
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Study how each response answers the exact question in sentence one, pairs DS-160
                facts with concrete Indian ties in sentence two, and stops cleanly within 15–20
                seconds.
              </p>
            </div>

            <div className="mt-9 space-y-7">
              {HINDI_SCRIPT_SAMPLES.map((sample) => (
                <article
                  key={sample.id}
                  className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xs"
                >
                  <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                      {sample.tag}
                    </span>
                    <div className="mt-1.5 grid gap-2 md:grid-cols-2 md:items-center">
                      <h3 className="text-base font-extrabold text-[#0F172A]">
                        Officer: &ldquo;{sample.officerEnglish}&rdquo;
                      </h3>
                      <p lang="hi" className="text-sm font-bold leading-relaxed text-[#071D45] sm:text-base">
                        ऑफिसर: &ldquo;{sample.officerHindi}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="grid divide-y divide-[#E2E8F0] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                    <div className="bg-[#F0FDFA]/35 p-6">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#0D9488]">
                        1. Devanagari Hindi (सटीक हिंदी उत्तर)
                      </div>
                      <p lang="hi" className="mt-3 text-[15px] font-semibold leading-7 text-[#0F172A]">
                        &ldquo;{sample.strongHindi}&rdquo;
                      </p>
                    </div>

                    <div className="p-6">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8]">
                        2. Natural Hinglish Pronunciation
                      </div>
                      <p className="mt-3 text-sm font-medium leading-6 text-[#0F172A]">
                        &ldquo;{sample.strongHinglish}&rdquo;
                      </p>
                    </div>

                    <div className="bg-[#F8FAFC] p-6">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#475569]">
                        3. English Consular Equivalent
                      </div>
                      <p className="mt-3 text-sm leading-6 text-[#1E293B]">
                        &ldquo;{sample.strongEnglish}&rdquo;
                      </p>
                      <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs leading-5 text-rose-900">
                        <strong>Red Flag Avoided:</strong> {sample.weakNote}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-white px-6 py-3.5 text-xs text-[#475569]">
                    <span>
                      <strong className="text-[#0F172A]">Consular Rubric Note:</strong>{" "}
                      {sample.coachingTip}
                    </span>
                    <Link
                      href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                      rel="nofollow"
                      className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:underline"
                    >
                      Practice This Prompt in Hindi <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How H-1B / F-1 Children Set Up Practice for Parents + INR Pricing */}
        <section className="border-b border-[#E2E8F0] bg-[#071D45] py-14 text-white sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
                  <Globe2 className="h-4 w-4 text-[#2DD4BF]" />
                  <span>Built for Families Across India &amp; Abroad</span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Set Up Hindi Mock Interviews for Your Parents in 60 Seconds
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">
                  No complex dashboards or passwords. Parents in Mumbai, Delhi NCR, Pune, Ahmedabad,
                  Jaipur, Lucknow, Indore, or Hyderabad can tap one browser link on their phone and
                  start speaking in Hindi immediately.
                </p>

                <ol className="mt-6 space-y-4 text-sm text-slate-100">
                  <li className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/8 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold">
                      1
                    </span>
                    <div>
                      <strong className="text-white">Quick Google or OTP Login:</strong> Unlock{" "}
                      <strong>1 Free 3-Minute Diagnostic</strong> right away—zero passport, PAN, or
                      Aadhaar details asked.
                    </div>
                  </li>
                  <li className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/8 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold">
                      2
                    </span>
                    <div>
                      <strong className="text-white">Select Hindi (हिंदी) &amp; Visitor Profile:</strong>{" "}
                      Configure US B1/B2, UK Visitor, or Canada TRV so questions focus on trip dates,
                      host visa status, ITR funding, and home ties.
                    </div>
                  </li>
                  <li className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/8 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold">
                      3
                    </span>
                    <div>
                      <strong className="text-white">Inspect the 4-Pillar Readiness Report:</strong>{" "}
                      Review transcripts together from anywhere in the world and fix date or sponsor
                      slip-ups days before the consulate slot.
                    </div>
                  </li>
                </ol>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md sm:p-7">
                  <span className="inline-flex items-center rounded-full bg-teal-400/20 px-3 py-1 text-xs font-bold text-teal-200">
                    One-Time Packs • Save 10% With VISAIN10
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-white">
                    Simple Credit Packs (INR Reference Pricing)
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-slate-100">
                    <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span>Free Diagnostic (1 Session • 3 Min)</span>
                      <strong className="text-teal-300">₹0 Free</strong>
                    </li>
                    <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span>1-Interview Trial Pack (2 Credits)</span>
                      <strong>$5 (~₹423)</strong>
                    </li>
                    <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span>Intensive Family Pack (10 Credits)</span>
                      <strong>$15 (~₹1,268)</strong>
                    </li>
                    <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span>Complete Pack (30 Credits)</span>
                      <strong>$39 USD</strong>
                    </li>
                    <li className="flex items-center justify-between text-xs text-slate-300">
                      <span>Monthly Subscriptions (Optional)</span>
                      <span>Starter $19/mo • Pro $49/mo</span>
                    </li>
                  </ul>

                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                      rel="nofollow"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#0F172A] transition hover:bg-sky-50"
                    >
                      <span>Start Free Hindi Session</span>
                      <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                    </Link>
                    <Link
                      href="/pricing"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/30 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/15"
                    >
                      View All Packs &amp; Apply VISAIN10
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <LandingFaqSection
          config={{
            eyebrow: "Hindi Visa Prep FAQs",
            heading: "Frequently Asked Questions About Hindi Visa Interview Practice",
            subtitle:
              "Clear answers on US Consulate Hindi interpreters, parent B1/B2 interviews, remote setup by US children, and INR pricing.",
            items: HINDI_FAQS,
          }}
        />

        {/* Related Hubs & Non-Government Disclaimer */}
        <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                  <Compass className="h-4 w-4 text-[#2563EB]" />
                  <span>Explore Related India &amp; Visitor Tracks</span>
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <Link
                    href="/us-visa-interview-preparation-india"
                    className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      India US Visa Hub
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">
                      Hyderabad, Mumbai, Delhi, Chennai &amp; Kolkata prep
                    </p>
                  </Link>
                  <Link
                    href="/b1-b2-visa"
                    className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      US B1/B2 Visitor Simulator
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">
                      Parents, family milestones, tourism &amp; business
                    </p>
                  </Link>
                  <Link
                    href="/f1-visa"
                    className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      US F-1 Student Simulator
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">
                      Form I-20 loans, ITR math &amp; university fit
                    </p>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-5">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                  <BookOpen className="h-4 w-4 text-[#0D9488]" />
                  <span>Recommended Guides</span>
                </h2>
                <ul className="mt-4 divide-y divide-slate-100 text-sm font-semibold text-[#1E293B]">
                  <li className="py-2.5 first:pt-0">
                    <Link
                      href="/blog/us-b1-b2-visitor-visa-interview-guide-for-parents-urdu-hindi-tips"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>US B1/B2 Visitor Visa Guide for Parents (Urdu &amp; Hindi Tips)</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                  <li className="py-2.5">
                    <Link
                      href="/ds-160-interview-consistency-guide"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>15 DS-160 Fields Consular Officers Cross-Check at the Window</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                  <li className="py-2.5">
                    <Link
                      href="/visa-interview/uk"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>UK Visitor &amp; Pre-CAS Credibility Interview Preparation</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                  <li className="py-2.5 last:pb-0">
                    <Link
                      href="/mobile-app"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>Add VisaPrepAI to Your Parents&apos; Phone Home Screen (10s)</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-xs leading-6 text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong>Independent Non-Government Disclaimer:</strong> VisaPrepAI is an independent
                educational AI communication simulator and has no affiliation with the U.S. Embassy
                in New Delhi, U.S. Consulates across India, UKVI, or IRCC Canada. Practicing never
                guarantees visa issuance.
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
