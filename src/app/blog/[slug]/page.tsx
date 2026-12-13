import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BLOG_POSTS, formatBlogDate, getBlogPost } from "@/lib/blog-posts";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import React from "react";

function renderRichText(text: string): React.ReactNode {
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2].trim();
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    if (isExternal) {
      parts.push(
        <a
          key={`${href}-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1D4ED8] underline decoration-[#93C5FD] underline-offset-2 hover:text-[#1E3A8A]"
        >
          {label}
        </a>
      );
    } else {
      parts.push(
        <Link
          key={`${href}-${match.index}`}
          href={href}
          className="font-semibold text-[#1D4ED8] underline decoration-[#93C5FD] underline-offset-2 hover:text-[#1E3A8A]"
        >
          {label}
        </Link>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Preparation Guide Not Found" };

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.featuredImage,
    imageWidth: 1280,
    imageHeight: 720,
    imageAlt: post.featuredImageAlt,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [`${SITE_URL}${post.featuredImage}`],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.authorName,
      jobTitle: post.authorRole,
      url: `${SITE_URL}/editorial-policy#editorial-team`,
    },
    reviewedBy: {
      "@type": "Person",
      name: "Nadia Siddiqui",
      jobTitle: "Lead Interview & Consular Research Editor",
      url: `${SITE_URL}/editorial-policy#editorial-team`,
    },
    publisher: {
      "@type": "Organization",
      name: "VisaPrepAI",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.webp`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.seoTitle, item: `${SITE_URL}/blog/${post.slug}` },
    ],
  };

  const faqSchema = post.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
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

      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:underline">Blog</Link>
          <span>/</span>
          <span className="truncate text-slate-900">{post.category}</span>
        </nav>

        <header className="mt-5 border-b border-[#E2E8F0] pb-7">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-semibold text-[#1E3A8A]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {post.readingMinutes} min read
            </span>
            <span className="text-slate-400">&bull;</span>
            <span className="text-slate-500">
              Updated <time dateTime={post.updatedAt}>{formatBlogDate(post.updatedAt)}</time>
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-600">{post.description}</p>

          {/* Named Author & Editorial Verification Byline (YMYL E-E-A-T) */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs text-slate-600">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-xs font-extrabold text-[#1E3A8A]">
                NS
              </span>
              <div>
                <div className="font-bold text-[#0F172A]">
                  By {post.authorName}{" "}
                  <span className="font-normal text-slate-500">&bull; {post.authorRole}</span>
                </div>
                <div className="text-[11px] text-slate-500">
                  Fact-checked against official published guidance &bull;{" "}
                  <Link href="/editorial-policy#editorial-team" className="font-semibold text-[#2563EB] hover:underline">
                    Editorial Review Standards
                  </Link>
                </div>
              </div>
            </div>
            {post.officialSource && (
              <a
                href={post.officialSource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#BFDBFE] bg-white px-3 py-1 font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
              >
                <BookOpenCheck className="h-3.5 w-3.5" />
                Primary Source
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <figure className="mt-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <img
              src={post.featuredImage}
              alt={post.featuredImageAlt}
              width={1280}
              height={720}
              className="aspect-video w-full object-cover"
            />
          </figure>
        </header>

        <section className="mt-8 rounded-2xl border border-[#DBEAFE] bg-[#F8FAFC] p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#1E3A8A]">
            Key Preparation Takeaways
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {post.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>{renderRichText(point)}</span>
              </li>
            ))}
          </ul>
        </section>

        <article className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold text-[#0F172A]">{section.heading}</h2>
              <div className="mt-3 space-y-4 text-base leading-7 text-slate-700">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{renderRichText(p)}</p>
                ))}
              </div>

              {section.infographic && (
                <figure className="mt-5 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
                  <img
                    src={section.infographic.src}
                    alt={section.infographic.alt}
                    width={section.infographic.width ?? 1200}
                    height={section.infographic.height ?? 1500}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                  <figcaption className="border-t border-[#E2E8F0] px-4 py-2.5 text-xs text-slate-600">
                    {section.infographic.caption}
                  </figcaption>
                </figure>
              )}

              {section.bullets && (
                <ul className="mt-4 space-y-2 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-sm leading-6 text-slate-700">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{renderRichText(b)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.examplePair && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-rose-700">
                      Vague / Risky Reply
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-800">
                      &ldquo;{section.examplePair.vague}&rdquo;
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Clear, Specific Reply
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-800">
                      &ldquo;{section.examplePair.strong}&rdquo;
                    </p>
                    <p className="mt-2 text-xs font-medium text-emerald-800">
                      Why it works: {section.examplePair.whyItWorks}
                    </p>
                  </div>
                </div>
              )}
            </section>
          ))}
        </article>

        <section className="mt-12 rounded-3xl border border-[#2563EB]/20 bg-[#EFF6FF]/60 p-7 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                Ready to Rehearse This Interview Out Loud?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Practice realistic spoken follow-ups with structured rubric feedback across 11 languages.
              </p>
            </div>
            <Link
              href={post.ctaHref}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              {post.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {post.relatedTracks && post.relatedTracks.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#BFDBFE]/70 pt-4 text-xs">
              <span className="font-semibold text-slate-600">Related Practice Simulators:</span>
              {post.relatedTracks.map((track) => (
                <Link
                  key={track.href}
                  href={track.href}
                  className="rounded-full border border-[#BFDBFE] bg-white px-3 py-1 font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
                >
                  {track.label} &rarr;
                </Link>
              ))}
            </div>
          )}
        </section>

        {post.faqs.length > 0 && (
          <section className="mt-12 space-y-4">
            <h2 className="text-xl font-bold text-[#0F172A]">Frequently Asked Questions</h2>
            {post.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-[#E2E8F0] p-5">
                <h3 className="font-semibold text-[#0F172A]">{f.q}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{renderRichText(f.a)}</p>
              </div>
            ))}
          </section>
        )}

        {(post.officialSource || (post.externalSources && post.externalSources.length > 0)) && (
          <section className="mt-10 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
            <h2 className="text-base font-bold text-[#0F172A]">
              Official Sources &amp; External References
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {post.officialSource && (
                <li className="flex items-start gap-2">
                  <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <a
                    href={post.officialSource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
                  >
                    <span>{post.officialSource.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </li>
              )}
              {(post.externalSources ?? []).map((src) => (
                <li key={src.url} className="flex items-start gap-2">
                  <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-10 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-5 text-amber-900">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <p>
            <strong>Educational Simulation Disclaimer:</strong> This article is for general spoken
            preparation only and does not constitute legal or immigration counsel.{" "}
            {post.officialSource && (
              <>
                Refer to{" "}
                <a
                  href={post.officialSource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-semibold underline"
                >
                  {post.officialSource.label}
                  <ExternalLink className="h-3 w-3" />
                </a>{" "}
                for official requirements.
              </>
            )}
          </p>
        </div>

        <section className="mt-12 border-t border-[#E2E8F0] pt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0F172A]">More Preparation Articles</h2>
            <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline">
              <ArrowLeft className="h-3.5 w-3.5" />
              All articles
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="rounded-2xl border border-[#E2E8F0] p-4 transition hover:border-[#2563EB]/40"
              >
                <div className="text-[11px] font-semibold text-[#0D9488]">{item.category}</div>
                <div className="mt-1 text-sm font-bold leading-snug text-[#0F172A]">
                  {item.title}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
