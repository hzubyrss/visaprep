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
  title: "Visa Interview Preparation in Urdu (اردو میں ویزا انٹرویو کی تیاری) | VisaPrepAI",
  absoluteTitle: true,
  description:
    "Practice US B1/B2, UK & Canada visa interview questions in live Urdu voice (اردو + Roman Urdu + English). Built for parents, families & first-time travelers from $5 (~PKR 1,390).",
  path: "/visa-interview-preparation-in-urdu",
  image: "/images/landing/b1b2-hero-bg.webp",
  imageAlt:
    "Parents and visa applicants practicing US, UK, and Canada visa interview answers in live Urdu voice on VisaPrepAI",
});

interface BilingualScriptSample {
  id: string;
  tag: string;
  officerEnglish: string;
  officerUrdu: string;
  weakNote: string;
  strongUrdu: string;
  strongRomanUrdu: string;
  strongEnglish: string;
  coachingTip: string;
}

const URDU_SCRIPT_SAMPLES: BilingualScriptSample[] = [
  {
    id: "purpose-parents",
    tag: "US B1/B2 • Parents Visiting Children",
    officerEnglish: "Why are you going to the United States, and how long will you stay?",
    officerUrdu: "آپ امریکہ کیوں جا رہے ہیں اور وہاں کتنے دن قیام کریں گے؟",
    weakNote:
      "Avoid vague stays like 'ہم پانچ چھ مہینے بچوں کے پاس رہیں گے، دیکھتے ہیں کب واپسی ہوتی ہے' (staying 5–6 months with no fixed return date).",
    strongUrdu:
      "گڈ مارننگ آفیسر۔ ہم اپنے بیٹے سے ملنے اور اس کی یونیورسٹی گریجویشن تقریب میں شرکت کے لیے تین ہفتوں کے لیے ہیوسٹن جا رہے ہیں۔ چار جون کو ہماری واپسی ہے کیونکہ لاہور میں میرا اپنا کاروبار اور چھوٹے بچے موجود ہیں۔",
    strongRomanUrdu:
      "Good morning Officer. Hum apne betay se milnay aur us ki university graduation ceremony mein shirkat ke liye teen hafton ke liye Houston ja rahay hain. 4 June ko hamari wapsi hai kyunkay Lahore mein mera apna karobar aur chotay bachay mojood hain.",
    strongEnglish:
      "Good morning, Officer. We are traveling to Houston for three weeks to visit our son and attend his university graduation ceremony. We return on June 4 because I manage my active business and our younger children in Lahore.",
    coachingTip:
      "States exact city (Houston), clear milestone reason, short 3-week duration, fixed return date, and active home ties in two calm sentences.",
  },
  {
    id: "funding-sponsor",
    tag: "Trip Funding & DS-160 Match",
    officerEnglish: "Who is paying for your tickets and travel expenses?",
    officerUrdu: "آپ کے سفری ٹکٹ اور دیگر اخراجات کون ادا کر رہا ہے؟",
    weakNote:
      "Never contradict Box 'Person Paying for Trip' on your DS-160 (for example, saying 'ہم خود دے رہے ہیں' when your US son was listed as sponsor on the DS-160).",
    strongUrdu:
      "میرے DS-160 فارم کے مطابق ہم اپنے ٹکٹ اور سفری اخراجات خود ادا کر رہے ہیں، جس کا تخمینہ تقریباً تین ہزار ڈالر ہے۔ میری ماہانہ آمدن ساڑھے پانچ لاکھ روپے ہے اور رہائش ہمارے بیٹے کے گھر پر ہوگی۔",
    strongRomanUrdu:
      "Meray DS-160 form ke mutabiq hum apne ticket aur safri akhrajat khud ada kar rahay hain, jis ka takhmina taqreeban teen hazar dollar hai. Meri mahana aamdan saarhay paanch lakh rupay hai aur rihaish hamaray betay ke ghar par hogi.",
    strongEnglish:
      "Matching my DS-160, we are paying for our own flights and travel costs—budgeted around $3,000—from my PKR 550,000 monthly income, while staying at our son's apartment.",
    coachingTip:
      "Matches the DS-160 payer field 100%, names a realistic budget, and connects it to steady monthly PKR earnings.",
  },
  {
    id: "us-child-status",
    tag: "U.S. Relative Legal Status Check",
    officerEnglish: "What does your son or daughter do in the U.S., and what visa are they on?",
    officerUrdu: "آپ کا بیٹا یا بیٹی امریکہ میں کیا کرتے ہیں اور ان کے پاس کون سا ویزا ہے؟",
    weakNote:
      "Hesitating or not knowing your child's employer, city, or visa category (H-1B, F-1, Green Card, or U.S. Citizen) raises immediate red flags.",
    strongUrdu:
      "ہمارا بیٹا ڈیلاس میں ایک سافٹ ویئر کمپنی میں سینیئر انجینئر ہے اور وہ پچھلے دو سال سے H-1B ورک ویزا پر قانونی طور پر کام کر رہا ہے۔",
    strongRomanUrdu:
      "Hamara beta Dallas mein aik software company mein Senior Engineer hai aur woh pichlay do saal se H-1B work visa par qanooni tor par kaam kar raha hai.",
    strongEnglish:
      "Our son is a Senior Engineer at a software firm in Dallas and has been working there on an H-1B work visa for the past two years.",
    coachingTip:
      "Parents should effortlessly know the child's city, job title or university, and exact legal visa status.",
  },
  {
    id: "return-ties-pakistan",
    tag: "Section 214(b) Home Ties in Pakistan",
    officerEnglish: "Why will you return to Pakistan after three weeks instead of staying longer?",
    officerUrdu: "آپ تین ہفتوں بعد پاکستان واپس کیوں آئیں گے، وہاں زیادہ دیر کیوں نہیں رکیں گے؟",
    weakNote:
      "Emotional promises like 'ہمیں اپنا ملک بہت پسند ہے، ہم کبھی اوور اسٹے نہیں کریں گے' carry weak weight compared to concrete daily responsibilities.",
    strongUrdu:
      "فیصل آباد میں میری ہول سیل ٹیکسٹائل دکان ہے جس کی روزانہ نگرانی میں خود کرتا ہوں، اور ہماری غیر شادی شدہ بیٹی جو یونیورسٹی میں پڑھتی ہے ہمارے ساتھ گھر پر رہتی ہے۔",
    strongRomanUrdu:
      "Faisalabad mein meri wholesale textile dukan hai jis ki rozana nigrani main khud karta hoon, aur hamari ghair-shadi-shuda beti jo university mein parhti hai hamaray saath ghar par rehti hai.",
    strongEnglish:
      "I personally supervise my wholesale textile shop in Faisalabad every week, and our unmarried university-going daughter lives with us at home.",
    coachingTip:
      "Concrete operational supervision and immediate household dependents in Pakistan demonstrate unmistakable temporary intent.",
  },
];

const INTERPRETER_RULES = [
  {
    track: "US B1/B2 Visitor Visa (Parents, Families & Business Owners)",
    ruleBadge: "Urdu / Punjabi Interpreter Allowed on Request",
    summary:
      "At US Embassy Islamabad and US Consulate Karachi, B1/B2 visitor applicants who are not comfortable in English can politely request an Urdu (or Punjabi) interpreter at the window. Rehearsing in live Urdu voice on VisaPrepAI ensures your answers stay short, factual, and 100% aligned with your DS-160.",
  },
  {
    track: "US F-1 Student & H-1B Work Visas",
    ruleBadge: "Final Window Interview Must Be in English",
    summary:
      "Academic students (Form I-20) and skilled workers must answer the consular officer in English. Many first-time Pakistani students use VisaPrepAI's Urdu mode on Day 1 to organize their financial math and career logic clearly, then switch to English voice mode for realistic embassy drills.",
  },
  {
    track: "UK Pre-CAS, UK Visitor & Canada Visa Verification",
    ruleBadge: "Urdu Clarity -> Confident English Delivery",
    summary:
      "UK university Pre-CAS credibility interviews require English fluency from students, whereas UK Standard Visitor / Canada family applicants benefit hugely from organizing clear itinerary and bank-trail facts in Urdu before any phone verification or port-of-entry conversation.",
  },
];

const URDU_FAQS = [
  {
    q: "کیا میں امریکہ کا B1/B2 وزٹ ویزا انٹرویو اردو میں دے سکتا ہوں؟ (Can I give my US B1/B2 visa interview in Urdu?)",
    a: "Yes. For non-immigrant B1/B2 tourist and family-visit interviews at US Embassy Islamabad and US Consulate General Karachi, parents and visitors who do not speak fluent English can politely request an official Urdu interpreter at the booth. Never force broken memorized English lines if you cannot understand follow-up questions; clear, truthful Urdu answers are far better than confused English scripts.",
  },
  {
    q: "How does VisaPrepAI's live Urdu AI Visa Officer work?",
    a: "When you select Urdu in the VisaPrepAI setup wizard, the AI interviewer speaks to you naturally in Urdu over your phone or laptop microphone, listens to your spoken Urdu reply, asks realistic follow-up questions if dates or PKR figures sound vague, and generates an instant 4-pillar readiness report.",
  },
  {
    q: "Can F-1 students practice in Urdu first and then switch to English?",
    a: "Yes! Your VisaPrepAI account supports 11 languages—including both Urdu and English—on the same preparation profile. Students often run one Urdu warm-up to structure their Form I-20 sponsor math, then run 3 to 5 English simulations to build crisp window fluency.",
  },
  {
    q: "How much does VisaPrepAI cost in Pakistan?",
    a: "Every new user gets 1 Free 3-Minute Diagnostic session with zero credit card required. Paid one-time packs start at $5 (~PKR 1,390 for 2 credits) and $15 (~PKR 4,170 for 10 credits), or $39 (30 credits), alongside Starter ($19/mo) and Pro ($49/mo) subscriptions. Use promo code VISAPAK10 at checkout for 10% OFF.",
  },
  {
    q: "Do my parents need to download an app or enter passport/CNIC numbers?",
    a: "No app store download and zero passport or CNIC numbers are required. Parents can open visaprepai.com directly in Chrome on Android or Safari on iPhone, tap the microphone button, and practice safely at home.",
  },
  {
    q: "Does practicing in Urdu on VisaPrepAI guarantee visa approval?",
    a: "No. VisaPrepAI is an independent educational AI voice simulator unaffiliated with any U.S., UK, or Canadian embassy. Visa decisions rest solely with official government consular officers.",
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
      name: "Pakistan US Visa Prep",
      item: `${SITE_URL}/us-visa-interview-preparation-pakistan`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Visa Interview Preparation in Urdu",
      item: `${SITE_URL}/visa-interview-preparation-in-urdu`,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: URDU_FAQS.map((item) => ({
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
  name: "Visa Interview Preparation in Urdu (اردو میں ویزا انٹرویو کی تیاری)",
  description:
    "Live two-way Urdu and English AI voice visa mock interview simulator for US B1/B2, UK, and Canada visa applicants, parents, and first-time travelers.",
  serviceType: "Multilingual AI Visa Interview Simulator (Urdu & English)",
  url: `${SITE_URL}/visa-interview-preparation-in-urdu`,
  provider: {
    "@type": "Organization",
    name: "VisaPrepAI",
    url: SITE_URL,
  },
  availableLanguage: ["ur", "en", "pa"],
};

export default function VisaInterviewPreparationInUrduPage() {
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
                href="/us-visa-interview-preparation-pakistan"
                className="hover:text-[#2563EB] hover:underline"
              >
                Pakistan Visa Hub
              </Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Urdu Voice Prep</span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
                  <Languages className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>Live Urdu + English AI Consular Voice Simulator</span>
                </div>

                <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.85rem]">
                  Visa Interview Preparation in Urdu for Parents, Families &amp; First-Time Applicants
                </h1>

                <p
                  dir="rtl"
                  lang="ur"
                  className="mt-3 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/75 px-4 py-3 text-right text-lg font-bold leading-loose text-[#071D45] sm:text-xl"
                >
                  امریکہ، برطانیہ اور کینیڈا ویزا انٹرویو کی تیاری اردو میں — گھر بیٹھے اے آئی ویزا آفیسر کے ساتھ بول کر مشق کریں
                </p>

                <p className="mt-4 max-w-2xl text-[15.5px] leading-7 text-[#475569] sm:text-[17px]">
                  Nervous about speaking English at the embassy window—or helping your parents
                  prepare for their US B1/B2 visitor appointment in Islamabad or Karachi? Practice
                  two-way spoken interviews in <strong>live Urdu voice</strong> first, verify complete
                  DS-160 accuracy, and switch seamlessly to English whenever needed.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                    rel="nofollow"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <Mic className="h-4 w-4" />
                    <span>Start Free 3-Min Urdu Diagnostic</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/demo"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
                  >
                    <span>Try Interactive Demo</span>
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-[#0F172A]">
                  {[
                    "1 Free 3-Minute Diagnostic",
                    "$5 (~PKR 1,390) 4-Credit Trial Pack",
                    "Code VISAPAK10 (10% OFF)",
                    "Works on Android, iPhone & Laptop",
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
                      src="/images/landing/b1b2-hero-bg.webp"
                      alt="Family applicant rehearsing B1/B2 visitor visa interview answers in Urdu on VisaPrepAI"
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D45]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#071D45]/85 px-3 py-1 text-[11px] font-semibold text-sky-200 backdrop-blur">
                      <Sparkles className="h-3.5 w-3.5 text-[#2DD4BF]" />
                      <span>Live Urdu Voice Roleplay</span>
                    </div>
                  </div>

                  <div className="mt-3 rounded-[20px] border border-white/15 bg-white/8 p-4">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      <span>Sample Urdu AI Officer Prompt</span>
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-emerald-300">
                        اردو وائس ایکٹو
                      </span>
                    </div>
                    <p
                      dir="rtl"
                      lang="ur"
                      className="mt-2.5 text-right text-base font-bold leading-relaxed text-white"
                    >
                      &ldquo;آپ امریکہ کس مقصد کے لیے جا رہے ہیں، اور پاکستان میں آپ کی واپسی کی کیا وجوہات ہیں؟&rdquo;
                    </p>
                    <p className="mt-1.5 text-xs text-slate-300">
                      &ldquo;For what purpose are you visiting the United States, and what ties bring you back to Pakistan?&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who Benefits Most + Official Interpreter Etiquette */}
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Users className="h-4 w-4" />
                <span>When to Use Urdu vs. English at the Embassy</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Official Consular Language &amp; Interpreter Etiquette Explained Clearly
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Many Pakistani families lose B1/B2 interviews because parents try to recite memorized
                English lines they do not speak naturally—and freeze when the officer asks a simple
                follow-up. Know the exact rule for your visa type:
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {INTERPRETER_RULES.map((item) => (
                <article
                  key={item.track}
                  className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                      {item.ruleBadge}
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold text-[#0F172A]">{item.track}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bilingual Spoken Script Lab: Nastaliq Urdu + Roman Urdu + English */}
        <section className="border-b border-[#E2E8F0] bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <MessageCircle className="h-4 w-4" />
                <span>Bilingual Spoken Q&amp;A Examples</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Nastaliq Urdu, Roman Urdu &amp; English Model Answers Side by Side
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Notice how every high-scoring answer stays within <strong>2 to 3 crisp sentences</strong>,
                matches your DS-160 facts, and avoids long stories. Use these structures to organize
                your own truthful details—never memorize someone else&apos;s facts.
              </p>
            </div>

            <div className="mt-9 space-y-7">
              {URDU_SCRIPT_SAMPLES.map((sample) => (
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
                      <p
                        dir="rtl"
                        lang="ur"
                        className="text-right text-base font-bold leading-relaxed text-[#071D45]"
                      >
                        آفیسر: &ldquo;{sample.officerUrdu}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="grid divide-y divide-[#E2E8F0] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                    {/* Nastaliq Urdu Column */}
                    <div className="bg-[#F0FDFA]/35 p-6">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#0D9488]">
                        1. Nastaliq Urdu (بہترین اردو جواب)
                      </div>
                      <p
                        dir="rtl"
                        lang="ur"
                        className="mt-3 text-right text-[16.5px] font-semibold leading-loose text-[#0F172A]"
                      >
                        &ldquo;{sample.strongUrdu}&rdquo;
                      </p>
                    </div>

                    {/* Roman Urdu Column */}
                    <div className="p-6">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8]">
                        2. Roman Urdu Spoken Guide
                      </div>
                      <p className="mt-3 text-sm font-medium leading-6 text-[#0F172A]">
                        &ldquo;{sample.strongRomanUrdu}&rdquo;
                      </p>
                    </div>

                    {/* English Window Equivalent + Coaching Cue */}
                    <div className="bg-[#F8FAFC] p-6">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#475569]">
                        3. Direct English Equivalent
                      </div>
                      <p className="mt-3 text-sm leading-6 text-[#1E293B]">
                        &ldquo;{sample.strongEnglish}&rdquo;
                      </p>
                      <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs leading-5 text-rose-900">
                        <strong>Mistake to Avoid:</strong> {sample.weakNote}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-white px-6 py-3.5 text-xs text-[#475569]">
                    <span>
                      <strong className="text-[#0F172A]">Why This Scores High:</strong>{" "}
                      {sample.coachingTip}
                    </span>
                    <Link
                      href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                      rel="nofollow"
                      className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:underline"
                    >
                      Practice This Question in Urdu <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Step-by-Step Setup for Parents & Families + PKR Pricing */}
        <section className="border-b border-[#E2E8F0] bg-[#071D45] py-14 text-white sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
                  <Globe2 className="h-4 w-4 text-[#2DD4BF]" />
                  <span>Easy Setup for Sons &amp; Daughters Abroad</span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Set Up Urdu Voice Practice for Your Parents in Under 2 Minutes
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">
                  Whether you live in Houston, New York, London, or Toronto and are sponsoring your
                  parents&apos; visit—or you are preparing yourself in Lahore, Karachi, Islamabad,
                  Rawalpindi, or Faisalabad—VisaPrepAI works straight inside any mobile browser.
                </p>

                <ol className="mt-6 space-y-4 text-sm text-slate-100">
                  <li className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/8 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold">
                      1
                    </span>
                    <div>
                      <strong className="text-white">Sign In Without Passwords:</strong> Use{" "}
                      <em>Continue with Google</em> or a 6-digit email code to unlock{" "}
                      <strong>1 Free 3-Minute Diagnostic</strong>.
                    </div>
                  </li>
                  <li className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/8 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold">
                      2
                    </span>
                    <div>
                      <strong className="text-white">Select Visa Country &amp; Urdu Voice:</strong>{" "}
                      Choose US B1/B2, US F-1, UK, or Canada and pick <strong>Urdu (اردو)</strong>{" "}
                      as the spoken interview language—zero passport or CNIC numbers needed.
                    </div>
                  </li>
                  <li className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/8 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold">
                      3
                    </span>
                    <div>
                      <strong className="text-white">Review the 4-Pillar Scorecard Together:</strong>{" "}
                      Check Clarity, DS-160 Consistency, Home Ties, and Financial Credibility after
                      each session, then switch between Urdu and English anytime.
                    </div>
                  </li>
                </ol>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md sm:p-7">
                  <span className="inline-flex items-center rounded-full bg-teal-400/20 px-3 py-1 text-xs font-bold text-teal-200">
                    Transparent Packs • Save 10% With VISAPAK10
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-white">
                    Flexible One-Time Credit Packs (No Forced Subscription)
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-slate-100">
                    <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span>Free Diagnostic (1 Session • 3 Min)</span>
                      <strong className="text-teal-300">$0 Free</strong>
                    </li>
                    <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span>1-Interview Trial Pack (2 Credits)</span>
                      <strong>$5 (~PKR 1,390)</strong>
                    </li>
                    <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span>Intensive Pack (10 Credits)</span>
                      <strong>$15 (~PKR 4,170)</strong>
                    </li>
                    <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span>Complete Family Pack (30 Credits)</span>
                      <strong>$39 USD</strong>
                    </li>
                    <li className="flex items-center justify-between text-xs text-slate-300">
                      <span>Monthly Plans (Optional)</span>
                      <span>Starter $19/mo • Pro $49/mo</span>
                    </li>
                  </ul>

                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                      rel="nofollow"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#0F172A] transition hover:bg-sky-50"
                    >
                      <span>Launch Free Urdu Session</span>
                      <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                    </Link>
                    <Link
                      href="/pricing"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/30 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/15"
                    >
                      Compare All Packs &amp; Apply VISAPAK10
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
            eyebrow: "Urdu Visa Prep FAQs",
            heading: "Frequently Asked Questions About Urdu Visa Interview Practice",
            subtitle:
              "Answers on US Embassy Urdu interpreters, parent B1/B2 preparation, F-1 English transition, and PKR pricing.",
            items: URDU_FAQS,
          }}
        />

        {/* Related Hubs & Independent Disclaimer */}
        <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                  <Compass className="h-4 w-4 text-[#2563EB]" />
                  <span>Explore Related Visa Simulators</span>
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <Link
                    href="/us-visa-interview-preparation-pakistan"
                    className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      Pakistan US Visa Hub
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">
                      Islamabad &amp; Karachi embassy prep, FBR &amp; PKR ties
                    </p>
                  </Link>
                  <Link
                    href="/b1-b2-visa"
                    className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      US B1/B2 Visitor Visa
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">
                      Parents, family visits, tourism &amp; business trips
                    </p>
                  </Link>
                  <Link
                    href="/visa-interview/uk"
                    className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                      UK Visa Interview Prep
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">
                      UK Pre-CAS student credibility &amp; visitor routes
                    </p>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 lg:col-span-5">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                  <BookOpen className="h-4 w-4 text-[#0D9488]" />
                  <span>Recommended Reading</span>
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
                      href="/visa-interview/canada"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>Canada TRV Visitor &amp; Study Permit Interview Preparation</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </Link>
                  </li>
                  <li className="py-2.5 last:pb-0">
                    <Link
                      href="/mobile-app"
                      className="flex items-center justify-between gap-2 hover:text-[#2563EB]"
                    >
                      <span>Add VisaPrepAI to Your Parents&apos; Android or iPhone Home Screen</span>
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
                AI communication practice tool and is not affiliated with the U.S. Department of
                State, UK Visas and Immigration (UKVI), IRCC Canada, or any embassy or consulate.
                Practicing in Urdu or English is strictly for educational readiness and never
                guarantees visa approval.
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
