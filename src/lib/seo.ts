import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export interface PageMetadataInput {
  /** Page title without brand suffix unless `absoluteTitle` is true. Keep total rendered title <= 60 chars. */
  title: string;
  /** Concise meta description (target 135-158 chars). */
  description: string;
  /** Canonical path starting with `/`, e.g. `/pricing` or `/`. */
  path: string;
  /** If true, renders `title` verbatim without appending ` | VisaPrepAI`. */
  absoluteTitle?: boolean;
  /** Optional override for Open Graph / Twitter title. */
  ogTitle?: string;
  /** Optional override for Open Graph / Twitter description. */
  ogDescription?: string;
  /** Relative or absolute social preview image URL (defaults to `/og-image.jpg`). */
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  ogTitle,
  ogDescription,
  image = "/og-image.jpg",
  imageWidth = 1200,
  imageHeight = 630,
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const cleanPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const canonicalUrl = cleanPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`;
  const fullTitle =
    absoluteTitle || title.includes("VisaPrep") ? title : `${title} | VisaPrepAI`;
  const resolvedOgTitle = ogTitle ?? fullTitle;
  const resolvedOgDesc = ogDescription ?? description;
  // Prefer WhatsApp-compatible .jpg sibling for /images/blog/*.webp & root OG .webp files
  const normalizedOgImage = image
    .replace(/^\/og-image-v2\.webp$/, "/og-image.jpg")
    .replace(/^\/visaprepai-og-image\.webp$/, "/og-image.jpg")
    .replace(/^(\/images\/blog\/[^?#]+)\.webp$/, "$1.jpg");
  const imageUrl = normalizedOgImage.startsWith("http")
    ? normalizedOgImage
    : `${SITE_URL}${normalizedOgImage}`;
  const imageMime = imageUrl.endsWith(".png")
    ? "image/png"
    : imageUrl.endsWith(".webp")
      ? "image/webp"
      : "image/jpeg";
  const resolvedAlt =
    imageAlt ?? "VisaPrepAI — AI Visa Interview Preparation & Feedback";

  return {
    title: absoluteTitle || title.includes("VisaPrep") ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type,
      siteName: "VisaPrepAI",
      url: canonicalUrl,
      title: resolvedOgTitle,
      description: resolvedOgDesc,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: imageWidth,
          height: imageHeight,
          type: imageMime,
          alt: resolvedAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDesc,
      images: [imageUrl],
    },
  };
}
