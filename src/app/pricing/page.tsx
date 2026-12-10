import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DynamicPricingCatalog } from "@/components/DynamicPricingCatalog";

export const metadata: Metadata = {
  title: "Pricing — VisaPrep Subscriptions & Interview Credit Packs",
  description:
    "Live VisaPrep interview preparation pricing: monthly plans and pay-as-you-go credit packs for US B1/B2, F-1, UK, Canada, job interviews, and academic panels.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="mx-auto max-w-7xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-[#0F172A]">
            Simple, transparent interview pricing
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Start with complimentary starter credits, subscribe monthly, or add pay-as-you-go credit
            packs synced live across Web and Android.
          </p>
        </div>

        <DynamicPricingCatalog />
      </main>
      <SiteFooter />
    </div>
  );
}
