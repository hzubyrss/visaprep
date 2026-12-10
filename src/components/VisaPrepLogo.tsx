import Link from "next/link";

interface VisaPrepLogoProps {
  href?: string;
  subtitle?: string;
  showSubtitle?: boolean;
  size?: "sm" | "md";
  inverted?: boolean;
}

export function VisaPrepLogo({
  href = "/",
  subtitle = "AI Visa Interview Practice",
  showSubtitle = true,
  size = "md",
  inverted = false,
}: VisaPrepLogoProps) {
  const iconBox = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const titleClass = size === "sm" ? "text-base" : "text-[19px]";

  const content = (
    <span className="inline-flex items-center gap-2.5 group">
      <span className={`relative flex ${iconBox} shrink-0 items-center justify-center`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-xs transition-transform duration-200 group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="visaprep-shield-grad" x1="6" y1="4" x2="34" y2="37" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
            <linearGradient id="visaprep-accent-grad" x1="12" y1="13" x2="29" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <path
            d="M20 3L6.5 8.4V18.8C6.5 27.9 12.3 35.8 20 38C27.7 35.8 33.5 27.9 33.5 18.8V8.4L20 3Z"
            fill="url(#visaprep-shield-grad)"
          />
          <path
            d="M20 5.6L9 10V18.8C9 26.4 13.7 33.1 20 35.2C26.3 33.1 31 26.4 31 18.8V10L20 5.6Z"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <path
            d="M14.2 20.4L18.1 24.3L26.8 15.2"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29.5" cy="11.5" r="3.2" fill="url(#visaprep-accent-grad)" stroke="white" strokeWidth="1.4" />
        </svg>
      </span>
      <span className="leading-tight">
        <span
          className={`block ${titleClass} font-extrabold tracking-tight ${
            inverted ? "text-white" : "text-[#0F172A]"
          }`}
        >
          Visa<span className={inverted ? "text-[#38BDF8]" : "text-[#2563EB]"}>Prep</span>
        </span>
        {showSubtitle && (
          <span
            className={`block text-[10.5px] font-semibold tracking-wide ${
              inverted ? "text-teal-300" : "text-[#0D9488]"
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
}
