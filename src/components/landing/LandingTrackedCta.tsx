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

const DISALLOWED_ROBOTS_PATH_REGEX =
  /^\/(login|register|dashboard|interview|affiliate\/(login|register|dashboard))(\/|\?|$)/;

export function LandingTrackedCta({
  href,
  pagePath,
  location,
  label,
  className,
  children,
}: LandingTrackedCtaProps) {
  const shouldNoFollow = DISALLOWED_ROBOTS_PATH_REGEX.test(href);
  return (
    <Link
      href={href}
      rel={shouldNoFollow ? "nofollow" : undefined}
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
