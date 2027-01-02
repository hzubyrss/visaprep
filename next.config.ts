import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "microphone=(self), camera=(), geolocation=()",
  },
];

const publicMarketingCacheHeaders = [
  {
    key: "Cache-Control",
    value: "public, s-maxage=3600, stale-while-revalidate=86400",
  },
];

const privateNoStoreHeaders = [
  {
    key: "Cache-Control",
    value: "private, no-store, no-cache, must-revalidate, max-age=0",
  },
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      { source: "/", headers: publicMarketingCacheHeaders },
      { source: "/f1-visa", headers: publicMarketingCacheHeaders },
      { source: "/b1-b2-visa", headers: publicMarketingCacheHeaders },
      { source: "/h1b-visa", headers: publicMarketingCacheHeaders },
      {
        source: "/f1-visa-interview-questions",
        headers: publicMarketingCacheHeaders,
      },
      { source: "/pricing", headers: publicMarketingCacheHeaders },
      { source: "/visa-interview/:path*", headers: publicMarketingCacheHeaders },
      { source: "/blog/:path*", headers: publicMarketingCacheHeaders },
      { source: "/how-it-works", headers: publicMarketingCacheHeaders },
      { source: "/demo", headers: publicMarketingCacheHeaders },
      { source: "/faqs", headers: publicMarketingCacheHeaders },
      { source: "/affiliate", headers: publicMarketingCacheHeaders },
      { source: "/affiliate/:path+", headers: privateNoStoreHeaders },
      { source: "/dashboard/:path*", headers: privateNoStoreHeaders },
      { source: "/admin/:path*", headers: privateNoStoreHeaders },
      { source: "/login", headers: privateNoStoreHeaders },
      { source: "/register", headers: privateNoStoreHeaders },
      { source: "/interview/:path*", headers: privateNoStoreHeaders },
      { source: "/english/:path*", headers: privateNoStoreHeaders },
      { source: "/translator/:path*", headers: privateNoStoreHeaders },
      { source: "/api/:path*", headers: privateNoStoreHeaders },
    ];
  },
  async redirects() {
    return [
      // Enforce canonical apex HTTPS domain when accessed via www or plain HTTP behind reverse proxy
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.visaprepai.com" }],
        destination: "https://visaprepai.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          { type: "host", value: "visaprepai.com" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination: "https://visaprepai.com/:path*",
        permanent: true,
      },
      // Unified single-page login/signup entry point (preserves query parameters automatically)
      {
        source: "/register",
        destination: "/login",
        permanent: false,
      },
      // Consolidate legacy /partners marketing page into official /affiliate portal
      {
        source: "/partners",
        destination: "/affiliate",
        permanent: true,
      },
      // Consolidate cannibalized US visa sub-routes into canonical landing pages (Ticket 001 §1.4)
      {
        source: "/visa-interview/usa/b1-b2",
        destination: "/b1-b2-visa",
        permanent: true,
      },
      {
        source: "/visa-interview/usa/f1",
        destination: "/f1-visa",
        permanent: true,
      },
      // Recover legacy /blogs/* organic & referral URLs (Ticket 001 §1.4)
      {
        source: "/blogs/top-10-most-asked-questions-in-f1-visa-interview",
        destination: "/f1-visa-interview-questions",
        permanent: true,
      },
      {
        source: "/blogs/:slug*",
        destination: "/blog/:slug*",
        permanent: true,
      },
      // Consolidate duplicate / thin utility pages per SEO audit
      {
        source: "/guides",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/other-interviews",
        destination: "/job-interview",
        permanent: true,
      },
      {
        source: "/blog/us-f1-visa-interview-guide-islamabad-karachi-hyderabad-mumbai",
        destination: "/blog/us-f1-visa-interview-guide-indian-applicants",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
