import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { CurrencyProvider } from "@/lib/currency-context";
import { GTM_CONTAINER_ID } from "@/lib/analytics";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { MicrosoftClarity } from "@/components/MicrosoftClarity";
import { AffiliateClickTracker } from "@/components/affiliate/AffiliateClickTracker";
import { UtmCaptureTracker } from "@/components/UtmCaptureTracker";
import { getOrganizationSameAsUrls } from "@/config/socials";
import { SITE_URL } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const activeSameAsUrls = getOrganizationSameAsUrls();

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VisaPrepAI",
  alternateName: "VisaPrep",
  url: SITE_URL,
  logo: `${SITE_URL}/icon-192.png`,
  description:
    "Independent AI voice interview simulator for international visa interviews, career hiring panels, and university admissions readiness.",
  ...(activeSameAsUrls.length > 0 ? { sameAs: activeSameAsUrls } : {}),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: `${SITE_URL}/contact`,
  },
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "VisaPrepAI",
  url: SITE_URL,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VisaPrepAI — AI Visa Interview Preparation",
    template: "%s | VisaPrepAI",
  },
  description:
    "Practice US B1/B2, F-1 Student, UK, Canada, Schengen, and Australia visa interviews out loud with an AI interviewer, realistic follow-ups, and rubric feedback.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon.webp", type: "image/webp", sizes: "256x256" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "VisaPrepAI",
    url: `${SITE_URL}/`,
    title: "VisaPrepAI — AI Visa Interview Preparation",
    description:
      "Practice visa interviews with AI-powered mock interviews, realistic questions, and personalized feedback.",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        secureUrl: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "VisaPrepAI — Practice Your Visa Interview with AI for Visa, Student, Work & Tourist Visas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VisaPrepAI — AI Visa Interview Preparation",
    description:
      "Practice visa interviews with AI-powered mock interviews, realistic questions, and personalized feedback.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0F172A]">
        {GTM_CONTAINER_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        <GoogleTagManager />
        <MicrosoftClarity />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
        />
        <UtmCaptureTracker />
        <AffiliateClickTracker />
        <AuthProvider>
          <CurrencyProvider>{children}</CurrencyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
