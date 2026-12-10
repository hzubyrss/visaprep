import type { Metadata } from "next";
import { DynamicPricingCatalog } from "@/components/DynamicPricingCatalog";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getLiveVisaPlans } from "@/lib/plans";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Pricing — VisaPrep Subscriptions & Interview Credit Packs",
  description:
    "Live VisaPrep interview preparation pricing synced from our admin catalog: free starter credits, monthly Pro & Premium plans, and pay-as-you-go credit packs.",
  alternates: { canonical: "/pricing" },
};

export default async function PricingPage() {
  const initialPlans = await getLiveVisaPlans();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <SiteHeader />

      <main id="main-content" className="flex-1">
        <PageHeroBanner
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
          badge="Live Admin-Synced Plans"
          title="Simple, Transparent Interview Pricing"
          description="Begin with 4 free starter credits, choose a monthly Pro or Premium subscription when your interview approaches, or add one-time credit packs synced across Web and Android."
          primaryCta={{ label: "Start Free (4 Credits)", href: "/register" }}
          secondaryCta={{ label: "Try Interactive Demo", href: "/demo" }}
          imageSrc="/hero/practice-uk-visa.jpg"
          imageAlt="Applicant practicing realistic AI voice interview on VisaPrep"
          imageBadge="Zero Hidden Fees • Auto Failure Refunds"
          highlights={["4 Free Credits", "Web & Android Sync", "Cancel Anytime"]}
        />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <DynamicPricingCatalog initialPlans={initialPlans} />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
