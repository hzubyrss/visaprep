import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { HeroBackgroundBackdrop } from "@/components/HeroBackgroundBackdrop";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BLOG_POSTS, formatBlogDate } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visa & Interview Preparation Blog — Practical Guides & Sample Answers",
  description:
    "Read research-backed VisaPrep articles covering US B1/B2, F-1, UK Student Route, Canada Study Permit, STAR job interview structures, and university admissions.",
  alternates: { canonical: "/blog" },
};

const BLOG_INDEX_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "VisaPrep Preparation Blog",
  url: `${SITE_URL}/blog`,
  description:
    "Educational guides and sample answers for visa interviews, job hiring panels, and university admissions.",
};

export default function BlogIndexPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BLOG_INDEX_SCHEMA) }}
      />
      <SiteHeader overlayHero />

      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-24 pb-12 sm:pt-28 sm:pb-16">
          <HeroBackgroundBackdrop />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#2563EB] hover:underline">Home</Link>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Blog</span>
            </nav>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1E3A8A] shadow-2xs">
                <BookOpen className="h-3.5 w-3.5 text-[#2563EB]" />
                VisaPrep Editorial Guides
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
                Visa, Career &amp; Academic Interview Blog
              </h1>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Clear, grounded guides with sample spoken answers, preparation checklists, and
                official government references—built to help you explain truthful details with calm
                confidence.
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition hover:border-[#2563EB]/35 hover:shadow-md"
              >
                <div>
                  <Link href={`/blog/${post.slug}`} className="block overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <img
                      src={post.featuredImage}
                      alt={post.featuredImageAlt}
                      width={1280}
                      height={720}
                      loading="lazy"
                      className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 font-semibold text-[#1E3A8A]">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readingMinutes} min read
                      </span>
                    </div>

                    <h2 className="mt-3 text-lg font-bold leading-snug text-[#0F172A]">
                      <Link href={`/blog/${post.slug}`} className="hover:text-[#2563EB]">
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-slate-600">{post.description}</p>
                  </div>
                </div>

                <div className="mx-6 mt-5 flex items-center justify-between border-t border-slate-100 py-4 text-xs">
                  <time dateTime={post.updatedAt} className="text-slate-500">
                    Updated {formatBlogDate(post.updatedAt)}
                  </time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                  >
                    Read guide <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
