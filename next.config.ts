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
