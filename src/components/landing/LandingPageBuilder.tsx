import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";
import { LandingBenefitsBento } from "./LandingBenefitsBento";
import { LandingEditorialIntro } from "./LandingEditorialIntro";
import { LandingEducationalDeepDive } from "./LandingEducationalDeepDive";
import { LandingFaqSection } from "./LandingFaqSection";
import { LandingFinalCtaBanner } from "./LandingFinalCtaBanner";
import { LandingHero } from "./LandingHero";
import { LandingHowItWorks } from "./LandingHowItWorks";
import { LandingInteractiveAnswerLab } from "./LandingInteractiveAnswerLab";
import { LandingProductShowcase } from "./LandingProductShowcase";
import { LandingSubTrackShowcase } from "./LandingSubTrackShowcase";
import { LandingTrustStrip } from "./LandingTrustStrip";
import type { LandingPageConfig, LandingSectionKey } from "./types";

const DEFAULT_SECTION_ORDER: LandingSectionKey[] = [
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
];

export function LandingPageBuilder({ config }: { config: LandingPageConfig }) {
  const canonicalUrl = `${SITE_URL}${config.canonicalPath}`;
  const order = config.sectionOrder || DEFAULT_SECTION_ORDER;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: config.breadcrumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.label,
      item: crumb.href ? `${SITE_URL}${crumb.href}` : canonicalUrl,
    })),
  };

  const faqSchema =
    config.faq && config.faq.items.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: config.faq.items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: config.serviceName,
    description: config.serviceDescription,
    serviceType: config.serviceType || "AI Visa Interview Practice Simulator",
    url: canonicalUrl,
    provider: {
      "@type": "Organization",
      name: "VisaPrepAI",
      url: SITE_URL,
    },
    areaServed: "Worldwide",
  };

  const renderSection = (key: LandingSectionKey) => {
    switch (key) {
      case "trust":
        return config.trustItems ? (
          <LandingTrustStrip key={key} items={config.trustItems} />
        ) : null;
      case "editorialIntro":
        return config.editorialIntro ? (
          <LandingEditorialIntro key={key} config={config.editorialIntro} />
        ) : null;
      case "subTracks":
        return config.subTracks ? (
          <LandingSubTrackShowcase key={key} config={config.subTracks} />
        ) : null;
      case "howItWorks":
        return config.howItWorks ? (
          <LandingHowItWorks
            key={key}
            pagePath={config.canonicalPath}
            config={config.howItWorks}
          />
        ) : null;
      case "interactiveAnswerLab":
        return config.interactiveAnswerLab ? (
          <LandingInteractiveAnswerLab
            key={key}
            pagePath={config.canonicalPath}
            config={config.interactiveAnswerLab}
          />
        ) : null;
      case "productShowcase":
        return config.productShowcase ? (
          <LandingProductShowcase
            key={key}
            pagePath={config.canonicalPath}
            config={config.productShowcase}
          />
        ) : null;
      case "benefits":
        return config.benefits ? (
          <LandingBenefitsBento
            key={key}
            pagePath={config.canonicalPath}
            config={config.benefits}
          />
        ) : null;
      case "educationalDeepDive":
        return config.educationalDeepDive ? (
          <LandingEducationalDeepDive key={key} config={config.educationalDeepDive} />
        ) : null;
      case "faq":
        return config.faq ? <LandingFaqSection key={key} config={config.faq} /> : null;
      case "finalCta":
        return (
          <LandingFinalCtaBanner
            key={key}
            pagePath={config.canonicalPath}
            config={config.finalCta}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <SiteHeader overlayHero={config.hero.variant === "split"} />

      <main id="main-content" className="flex-1">
        <LandingHero
          pagePath={config.canonicalPath}
          breadcrumbs={config.breadcrumbs}
          hero={config.hero}
        />
        {order.map((sectionKey) => renderSection(sectionKey))}
      </main>

      <SiteFooter />
    </div>
  );
}
