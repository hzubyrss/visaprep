"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { GTM_CONTAINER_ID, pushDataLayerEvent } from "@/lib/analytics";

export function GoogleTagManager() {
  const pathname = usePathname();
  const isInitialLoad = useRef(true);

  useEffect(() => {
    // Initial page load is automatically recorded by GTM / embedded GA4 (G-D8FBD7YEMP);
    // push virtual page_view on subsequent Next.js client-side SPA navigations.
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    if (typeof window === "undefined") return;

    pushDataLayerEvent("virtual_page_view", {
      page_path: pathname + window.location.search,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  if (!GTM_CONTAINER_ID) return null;

  return (
    <>
      <Script
        id="gtm-datalayer-bootstrap"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('js', new Date());
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
          `.trim(),
        }}
      />
      <Script
        id="gtm-loader-script"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
