"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { pushDataLayerEvent } from "@/lib/analytics";

interface LandingTrackedCtaProps {
  href: string;
  pagePath: string;
  location: string;
  label: string;
  className: string;
  children: ReactNode;
}

export function LandingTrackedCta({
  href,
  pagePath,
  location,
  label,
  className,
  children,
}: LandingTrackedCtaProps) {
  return (
    <Link
      href={href}
      onClick={() =>
        pushDataLayerEvent("landing_cta_click", {
          page_path: pagePath,
          cta_location: location,
          cta_label: label,
          destination_url: href,
        })
      }
      className={className}
    >
      {children}
    </Link>
  );
}
