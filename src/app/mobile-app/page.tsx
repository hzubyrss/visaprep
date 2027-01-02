import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Laptop,
  Mic,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Volume2,
} from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { LandingFaqSection } from "@/components/landing/LandingFaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "VisaPrepAI Mobile Web App (Android & iPhone — No Download Needed)",
  description:
    "Practice live AI voice visa mock interviews on Android and iPhone with zero download bloat. Add VisaPrepAI to your Home Screen in 10 seconds with full cross-device credit sync.",
  path: "/mobile-app",
  image: "/hero/visaprep-android-mockup.webp",
  imageAlt:
    "VisaPrepAI mobile web app running a live AI voice visa mock interview on an Android and iPhone smartphone",
});

const MOBILE_MIC_TIPS = [
  {
    title: "1. Practice Standing Up (Consular Window Posture)",
    detail:
      "Most U.S. Embassy interviews happen standing at a glass booth. Hold your phone at chest height or wear wired/Bluetooth earbuds while standing so your breathing and voice projection match real interview morning.",
  },
  {
    title: "2. One-Tap Browser Microphone Permission",
    detail:
      "When Chrome (Android) or Safari (iPhone) asks 'Allow visaprepai.com to use your microphone?', tap Allow. No background recording ever runs outside an active mock interview session.",
  },
  {
    title: "3. Quiet Room & 4G/LTE or Wi-Fi Stability",
    detail:
      "VisaPrepAI streams low-latency voice audio optimized for standard 4G/LTE mobile data and home Wi-Fi across Pakistan, India, and worldwide—simply close loud background fans or TV audio for crisp speech recognition.",
  },
];

const MOBILE_APP_FAQS = [
  {
    q: "Do I need to download an app from an app store to use VisaPrepAI on my phone?",
    a: "No download is required! VisaPrepAI's full live AI voice interview room, 11 languages (including English, Urdu, and Hindi), and 4-pillar readiness scorecards run directly inside Chrome on Android and Safari on iPhone/iPad. You can pin it to your Home Screen in 10 seconds as a lightweight Progressive Web App (PWA) taking virtually 0 MB of phone storage.",
  },
  {
    q: "Is there an official VisaPrepAI Android app coming to Google Play?",
    a: "Yes—our native Android build is undergoing official Google Play rollout readiness. Until the official Google Play Store badge is published directly on this page, always use the official visaprepai.com Mobile Web App / Home Screen shortcut and never download third-party APK files from unofficial websites.",
  },
  {
    q: "Do my credits, transcripts, and preparation profile sync between my laptop and phone?",
    a: "100% yes. Simply sign in with the same email (via Continue with Google or a 6-digit passwordless OTP code) on your laptop, Android phone, or iPhone—your remaining interview credits, saved visa profile, and past 4-pillar scorecards sync automatically.",
  },
  {
    q: "Can my parents use the Mobile Web App easily for Urdu or Hindi B1/B2 practice?",
    a: "Yes. Once you add VisaPrepAI to your parents' Android or iPhone Home Screen, it opens full-screen with one tap just like a native app. Select Urdu or Hindi once in the profile setup and they can practice speaking hands-free.",
  },
  {
    q: "How much does mobile practice cost?",
    a: "Mobile and desktop share one unified account: start with 1 Free 3-Minute Diagnostic, then unlock one-time credit packs ($5 1-Interview Trial Pack [2 Credits], $15 10-Credit Pack [10 Credits], or $39 30-Credit Pack [30 Credits]) or monthly plans (Starter $19/mo, Pro $49/mo).",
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
      name: "Mobile Web App (Android & iOS)",
      item: `${SITE_URL}/mobile-app`,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MOBILE_APP_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const SOFTWARE_APP_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "VisaPrepAI Mobile Web App",
  url: `${SITE_URL}/mobile-app`,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Android, iOS, Windows, macOS",
  browserRequirements: "Requires modern mobile or desktop browser with microphone support (Chrome, Safari, Edge)",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Includes 1 Free 3-Minute AI Voice Diagnostic; optional credit packs from $5 USD.",
  },
};

export default function MobileAppDiscoveryPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_APP_SCHEMA) }}
      />

      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        {/* Hero */}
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
              <span className="font-semibold text-[#0F172A]">Mobile Web App (Android &amp; iOS)</span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs">
                  <Smartphone className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>Instant Mobile Browser Web App • Android &amp; iPhone • Zero Storage Bloat</span>
                </div>

                <h1 className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.9rem]">
                  Practice Your Visa Interview on Android or iPhone—No Download Needed
                </h1>

                <p className="mt-4 max-w-2xl text-[15.5px] leading-7 text-[#475569] sm:text-[17px]">
                  Turn your smartphone into a live consular practice booth anywhere, anytime. Open
                  VisaPrepAI instantly in Chrome or Safari, pin our{" "}
                  <strong>10-second Home Screen Web App</strong>, and rehearse hands-free in English,
                  Urdu, Hindi, or 8+ other languages with seamless desktop-to-mobile credit sync.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                    rel="nofollow"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.55)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <Mic className="h-4 w-4" />
                    <span>Launch Mobile Web App Free</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <a
                    href="#install-in-10-seconds"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#2563EB]/40 hover:bg-[#F8FAFC]"
                  >
                    <span>10-Second Home Screen Steps</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-[#0F172A]">
                  {[
                    "Works on Android Chrome & iPhone Safari",
                    "1 Free 3-Minute Voice Diagnostic",
                    "Instant Laptop <-> Mobile Credit Sync",
                    "Official Google Play Rollout Upcoming",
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
                <div className="mx-auto max-w-md overflow-hidden rounded-[30px] border border-[#E2E8F0] bg-[#071D45] p-4 text-white shadow-[0_24px_60px_-18px_rgba(7,29,69,0.45)]">
                  <div className="overflow-hidden rounded-[22px] border border-white/15 bg-slate-900">
                    <img
                      src="/hero/visaprep-android-mockup.webp"
                      alt="VisaPrepAI mobile web app interface on smartphone showing live voice visa interview session"
                      className="aspect-[16/11] w-full object-cover object-center"
                    />
                  </div>
                  <div className="mt-3.5 flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-sky-200">
                      <Sparkles className="h-3.5 w-3.5 text-[#2DD4BF]" />
                      Full Voice AI + 4-Pillar Scorecards
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-bold text-emerald-300">
                      0 MB Install
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-Step 10-Second Add to Home Screen Guide */}
        <section
          id="install-in-10-seconds"
          className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Smartphone className="h-4 w-4" />
                <span>PWA Quick Setup</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Add VisaPrepAI to Your Android or iPhone Home Screen in 10 Seconds
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                Pinning VisaPrepAI gives you a 1-tap home-screen icon and distraction-free
                full-screen voice booth—without waiting on large app store downloads.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {/* Android Card */}
              <article className="rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-2xs">
                <span className="inline-flex items-center rounded-full bg-[#F0FDFA] px-3.5 py-1 text-xs font-extrabold text-[#0F766E]">
                  Android (Google Chrome / Samsung Internet)
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#0F172A]">
                  3 Taps on Any Android Phone
                </h3>
                <ol className="mt-5 space-y-4 text-sm text-[#334155]">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-xs font-extrabold text-white">
                      1
                    </span>
                    <span>
                      Open <strong>visaprepai.com</strong> in <strong>Google Chrome</strong> on your
                      Android device.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-xs font-extrabold text-white">
                      2
                    </span>
                    <span>
                      Tap the <strong>three-dot menu (⋮)</strong> in the top-right corner of Chrome.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-xs font-extrabold text-white">
                      3
                    </span>
                    <span>
                      Tap <strong>&ldquo;Add to Home screen&rdquo;</strong> (or{" "}
                      <strong>&ldquo;Install app&rdquo;</strong>) and confirm. Your VisaPrepAI icon
                      is now live on your home screen!
                    </span>
                  </li>
                </ol>
              </article>

              {/* iPhone / iOS Card */}
              <article className="rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-2xs">
                <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold text-[#1D4ED8]">
                  iPhone &amp; iPad (Apple Safari on iOS)
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#0F172A]">
                  3 Taps on Any iPhone or iPad
                </h3>
                <ol className="mt-5 space-y-4 text-sm text-[#334155]">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold text-white">
                      1
                    </span>
                    <span>
                      Open <strong>visaprepai.com</strong> in <strong>Safari</strong> on your iPhone
                      or iPad.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold text-white">
                      2
                    </span>
                    <span>
                      Tap the <strong>Share button (square with upward arrow ↑)</strong> on the
                      bottom Safari toolbar.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-extrabold text-white">
                      3
                    </span>
                    <span>
                      Scroll down, tap <strong>&ldquo;Add to Home Screen&rdquo;</strong>, and tap{" "}
                      <strong>Add</strong> in the top-right corner.
                    </span>
                  </li>
                </ol>
              </article>
            </div>
          </div>
        </section>

        {/* Microphone Setup, Cross-Device Sync & Upcoming Google Play Note */}
        <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                  <Volume2 className="h-4 w-4" />
                  <span>Mobile Voice Best Practices</span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                  Microphone &amp; Standing-Posture Tips for Clear Mobile Practice
                </h2>
                <div className="mt-6 space-y-4">
                  {MOBILE_MIC_TIPS.map((tip) => (
                    <article
                      key={tip.title}
                      className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                    >
                      <h3 className="text-base font-extrabold text-[#0F172A]">{tip.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#475569]">{tip.detail}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-3xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-6">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8]">
                    <RefreshCw className="h-4 w-4 text-[#2563EB]" />
                    <span>Unified Cross-Device Sync</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-extrabold text-[#0F172A]">
                    Start on Your Laptop, Rehearse on Your Phone in the Cab
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#334155]">
                    Sign in with <em>Continue with Google</em> or a 6-digit email code. Your{" "}
                    <strong>1 Free 3-Minute Diagnostic</strong>, <strong>$5 / $15 / $39</strong>{" "}
                    credit packs, saved visa profile, and 4-pillar transcripts stay synced in real
                    time between desktop and mobile.
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-xs font-bold text-[#1D4ED8]">
                    <Laptop className="h-4 w-4" />
                    <span>Desktop Web</span>
                    <span>&harr;</span>
                    <Smartphone className="h-4 w-4" />
                    <span>Android &amp; iPhone</span>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#E2E8F0] bg-[#071D45] p-6 text-white">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-teal-300">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Official Google Play Rollout Notice</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-extrabold text-white">
                    Upcoming Official Google Play Store Availability
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-200 sm:text-sm">
                    Our native Android package is progressing toward official Google Play Store
                    availability. Today, you get 100% of the exact same live voice simulator inside
                    our browser Web App above—<strong>never install unofficial third-party APK files</strong>.
                  </p>
                  <Link
                    href="/register?next=%2Fdashboard%2Fstart%3Fcategory%3Dvisa"
                    rel="nofollow"
                    className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#0F172A] transition hover:bg-sky-50"
                  >
                    <span>Open Mobile Web Simulator Now</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#2563EB]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <LandingFaqSection
          config={{
            eyebrow: "Mobile Web App FAQs",
            heading: "Android, iPhone & Home Screen Setup FAQs",
            subtitle:
              "Answers on browser compatibility, microphone permissions, cross-device credits, and Google Play status.",
            items: MOBILE_APP_FAQS,
          }}
        />

        {/* Related Hubs & Disclaimer */}
        <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                <Compass className="h-4 w-4 text-[#2563EB]" />
                <span>Popular Mobile Voice Practice Tracks</span>
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Link
                  href="/b1-b2-visa"
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#0F172A]">US B1/B2 Visitor Visa</div>
                  <p className="mt-1 text-xs text-[#64748B]">Tourism, family &amp; business meetings</p>
                </Link>
                <Link
                  href="/f1-visa"
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#0F172A]">US F-1 Student Visa</div>
                  <p className="mt-1 text-xs text-[#64748B]">Form I-20 math, loans &amp; 214(b) ties</p>
                </Link>
                <Link
                  href="/visa-interview-preparation-in-urdu"
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#0F172A]">Urdu Voice Simulator</div>
                  <p className="mt-1 text-xs text-[#64748B]">اردو + English practice for parents</p>
                </Link>
                <Link
                  href="/visa-interview-preparation-in-hindi"
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB]/45 hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#0F172A]">Hindi Voice Simulator</div>
                  <p className="mt-1 text-xs text-[#64748B]">हिंदी + English practice for parents</p>
                </Link>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-xs leading-6 text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong>Independent Non-Government Disclaimer:</strong> VisaPrepAI is an independent
                educational AI communication simulator unaffiliated with any U.S., UK, Canadian,
                Australian, or Schengen government agency. Practicing on mobile or desktop never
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
