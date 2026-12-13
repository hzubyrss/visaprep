import Script from "next/script";

const DEFAULT_VISA_CLARITY_ID = "zsids6se22";

export function MicrosoftClarity() {
  const configured = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim();
  const projectId = configured === "" ? "" : configured || DEFAULT_VISA_CLARITY_ID;

  if (!projectId) return null;

  return (
    <Script
      id="microsoft-clarity-init"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
(function(c,l,a,r,i,t,y){
  if (typeof window !== "undefined") {
    var h = window.location.hostname;
    if (h === "localhost" || h === "127.0.0.1") return;
    if (c[a] || l.querySelector('script[src*="clarity.ms/tag/"]')) return;
  }
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", ${JSON.stringify(projectId)});
        `.trim(),
      }}
    />
  );
}
