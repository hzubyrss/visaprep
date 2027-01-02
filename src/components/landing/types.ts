export type HeroVariant = "split" | "cinematic" | "editorial" | "product";

export type LandingSectionKey =
  | "trust"
  | "editorialIntro"
  | "subTracks"
  | "howItWorks"
  | "interactiveAnswerLab"
  | "productShowcase"
  | "benefits"
  | "educationalDeepDive"
  | "faq"
  | "finalCta";

export interface LandingCta {
  label: string;
  href: string;
  location?: string;
}

export interface LandingBreadcrumb {
  label: string;
  href?: string;
}

export interface LandingHeroConfig {
  variant: HeroVariant;
  badge: string;
  title: string;
  description: string;
  primaryCta: LandingCta;
  secondaryCta?: LandingCta;
  benefits: string[];
  imageSrc: string;
  imageAlt: string;
  mobileImageSrc?: string;
  imageBadge?: string;
  imageCaption?: string;
  floatingPrompt?: {
    eyebrow: string;
    question: string;
    metricLabel: string;
    metricValue: string;
    statusLabel: string;
  };
  productPreviewSrc?: string;
  productPreviewAlt?: string;
}

export interface LandingTrustItem {
  eyebrow: string;
  title: string;
  detail: string;
  icon: "shield" | "mic" | "languages" | "chart" | "clock" | "smartphone";
}

export interface LandingQuickFact {
  label: string;
  value: string;
}

export interface LandingEditorialIntroConfig {
  eyebrow: string;
  title: string;
  lead: string;
  paragraphs: string[];
  imageSrc: string;
  imageAlt: string;
  imageCaption?: string;
  imagePosition?: "left" | "right";
  quickFacts: LandingQuickFact[];
}

export interface LandingSubTrackItem {
  code: string;
  title: string;
  desc: string;
  href: string;
  formsNote?: string;
  ctaLabel?: string;
}

export interface LandingSubTracksConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: LandingSubTrackItem[];
}

export interface LandingHowItWorksStep {
  stepNumber: string;
  shortTitle: string;
  title: string;
  description: string;
  durationNote: string;
  bullets: string[];
  screenshotSrc: string;
  screenshotAlt: string;
}

export interface LandingHowItWorksConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: LandingHowItWorksStep[];
  cta?: LandingCta;
}

export interface LandingAnswerScenario {
  id: string;
  category: string;
  question: string;
  officerContext: string;
  weakAnswer: string;
  weakIssue: string;
  strongAnswer: string;
  whyItWorks: string;
  idealPacing: string;
}

export interface LandingInteractiveAnswerLabConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  scenarios: LandingAnswerScenario[];
  practiceCta: LandingCta;
}

export interface LandingProductScreen {
  id: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export interface LandingProductShowcaseConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  highlights: string[];
  screens: LandingProductScreen[];
  primaryCta: LandingCta;
  secondaryCta?: LandingCta;
}

export interface LandingBenefitsConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  featured: {
    badge: string;
    title: string;
    description: string;
    bullets: string[];
    cta: LandingCta;
  };
  principles: {
    number: string;
    title: string;
    detail: string;
  }[];
}

export interface LandingDocumentRow {
  visaTrack: string;
  primaryForms: string;
  spokenAlignmentFocus: string;
  typicalDuration: string;
}

export interface LandingEducationalDeepDiveConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  documentMatrixTitle: string;
  documentMatrix: LandingDocumentRow[];
  mistakesTitle: string;
  commonMistakes: {
    mistake: string;
    fix: string;
  }[];
  rubricTitle: string;
  rubricDimensions: {
    name: string;
    weightNote: string;
    focus: string;
  }[];
  languageCallout?: {
    title: string;
    description: string;
  };
}

export interface LandingFaqItem {
  q: string;
  a: string;
}

export interface LandingFaqConfig {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  items: LandingFaqItem[];
}

export interface LandingRelatedTrack {
  href: string;
  label: string;
  desc: string;
}

export interface LandingRelatedArticle {
  href: string;
  title: string;
}

export interface LandingFinalCtaConfig {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: LandingCta;
  secondaryCta?: LandingCta;
  reassurancePoints: string[];
  backgroundImageSrc?: string;
  relatedTracks: LandingRelatedTrack[];
  relatedArticles?: LandingRelatedArticle[];
  disclaimerText: string;
}

export interface LandingPageConfig {
  canonicalPath: string;
  serviceName: string;
  serviceDescription: string;
  serviceType?: string;
  breadcrumbs: LandingBreadcrumb[];
  hero: LandingHeroConfig;
  sectionOrder?: LandingSectionKey[];
  trustItems?: LandingTrustItem[];
  editorialIntro?: LandingEditorialIntroConfig;
  subTracks?: LandingSubTracksConfig;
  howItWorks?: LandingHowItWorksConfig;
  interactiveAnswerLab?: LandingInteractiveAnswerLabConfig;
  productShowcase?: LandingProductShowcaseConfig;
  benefits?: LandingBenefitsConfig;
  educationalDeepDive?: LandingEducationalDeepDiveConfig;
  faq?: LandingFaqConfig;
  finalCta: LandingFinalCtaConfig;
}
