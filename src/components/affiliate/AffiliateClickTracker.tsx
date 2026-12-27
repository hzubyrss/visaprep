"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { affiliateClient } from "@/lib/affiliate-client";

function AffiliateClickTrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const trackedRefKey = useRef<string>("");

  useEffect(() => {
    const ref = searchParams?.get("ref")?.trim();
    if (!ref) return;

    const lnk = searchParams?.get("lnk")?.trim() || undefined;
    const camp = searchParams?.get("camp")?.trim() || undefined;
    const dedupeKey = `${ref}:${lnk || ""}:${camp || ""}:${pathname || "/"}`;
    if (trackedRefKey.current === dedupeKey) return;
    trackedRefKey.current = dedupeKey;

    try {
      window.sessionStorage.setItem("vp_affiliate_ref", ref.toUpperCase());
    } catch {
      // Ignore private-browsing storage errors
    }

    void affiliateClient
      .trackClick({
        ref,
        lnk,
        camp,
        landing_path: pathname || "/",
        referrer: typeof document !== "undefined" ? document.referrer || undefined : undefined,
        utm_source: searchParams?.get("utm_source") || undefined,
        utm_medium: searchParams?.get("utm_medium") || undefined,
        utm_campaign: searchParams?.get("utm_campaign") || undefined,
        utm_term: searchParams?.get("utm_term") || undefined,
        utm_content: searchParams?.get("utm_content") || undefined,
      })
      .catch(() => {
        // Silent fail so visitor navigation is never disrupted
      });
  }, [pathname, searchParams]);

  return null;
}

export function AffiliateClickTracker() {
  return (
    <Suspense fallback={null}>
      <AffiliateClickTrackerInner />
    </Suspense>
  );
}
