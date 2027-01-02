import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Clock, ExternalLink, HelpCircle, ShieldCheck, Users } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getActiveSocialLinks } from "@/config/socials";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Support & Partnerships",
  description:
    "Send a direct message to VisaPrepAI support for Email OTP sign-in, practice credits, account review requests, or university advising partnerships.",
  path: "/contact",
});

const CONTACT_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Contact Us", item: `${SITE_URL}/contact` },
  ],
};

const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact VisaPrepAI",
  url: `${SITE_URL}/contact`,
  description:
    "Online support and institutional partnership contact form for VisaPrepAI interview preparation.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_PAGE_SCHEMA) }}
      />
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-24 pb-11 sm:pt-28 sm:pb-13">
          <HeroBackgroundBackdrop />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav
              className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2563EB] hover:underline">
                Home
              </Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Contact Us</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1 text-xs font-bold text-[#1D4ED8] shadow-2xs">
              Online Support &amp; Institutional Desk
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px]">
              Contact VisaPrepAI
            </h1>
            <p className="mt-2.5 max-w-2xl text-base leading-7 text-slate-600">
              Need help with Email OTP sign-in, interview credits, account review requests, or
              university cohort packages? Submit the form below and our team will respond directly
              to your inbox.
            </p>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7 xl:col-span-8">
            <ContactFormClient />
          </div>

          <aside className="space-y-5 lg:col-span-5 xl:col-span-4">
            <div className="rounded-3xl border border-[#DBEAFE] bg-[#F8FAFC] p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <Clock className="h-4 w-4 text-[#2563EB]" />
                Support Hours &amp; Response Time
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Our support desk reviews incoming tickets{" "}
                <strong className="text-[#0F172A]">Monday &ndash; Saturday, 09:00 &ndash; 18:00 UTC</strong>.
                Most account, billing, and credit inquiries receive a reply within{" "}
                <strong className="text-[#0F172A]">1 business day</strong>.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <Building2 className="h-4 w-4 text-[#0D9488]" />
                Universities &amp; Study Advising Teams
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                International student offices, university career centers, and scholarship cohorts
                can select <strong>Universities &amp; Study Advising Teams</strong> in the form to
                request multi-seat readiness packages and custom institutional templates.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                Data Export &amp; Account Review
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Signed-in members on <strong>{SITE_DOMAIN}</strong> can export their personal JSON
                archive anytime or submit an account deactivation/deletion request for administrator
                review directly inside{" "}
                <Link
                  href="/login?next=/dashboard/settings"
                  rel="nofollow"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  Privacy &amp; Settings
                </Link>
                .
              </p>
            </div>

            {getActiveSocialLinks().length > 0 && (
              <div className="rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF] to-white p-6 shadow-2xs">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <Users className="h-4 w-4 text-[#2563EB]" />
                  Follow &amp; Join Our Visa Prep Community
                </div>
                <p className="mt-1.5 text-xs leading-5 text-slate-600">
                  Watch daily spoken answer breakdowns and connect with fellow applicants preparing
                  for embassy interviews.
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {getActiveSocialLinks().map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white px-3 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs transition hover:border-[#2563EB] hover:bg-[#EFF6FF]"
                    >
                      <span>{social.shortLabel}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <HelpCircle className="h-4 w-4 text-[#2563EB]" />
                Quick Self-Service Answers
              </div>
              <ul className="mt-3 space-y-2.5 text-xs font-semibold">
                <li>
                  <Link href="/faqs" className="text-[#2563EB] hover:underline">
                    Browse Frequently Asked Questions &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-[#2563EB] hover:underline">
                    Compare Practice Plans &amp; Credit Packs &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="text-[#2563EB] hover:underline">
                    See How AI Voice Practice Works &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/editorial-policy" className="text-[#2563EB] hover:underline">
                    Read Editorial &amp; Research Standards &rarr;
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
