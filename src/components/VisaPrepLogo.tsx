import Image from "next/image";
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
  size = "md",
  inverted = false,
}: VisaPrepLogoProps) {
  const heightClass = size === "sm" ? "h-8 sm:h-9" : "h-9 sm:h-[42px]";
  const src = inverted
    ? "/images/brand/visaprepai-logo-inverted.webp"
    : "/images/brand/visaprepai-logo.webp";

  const content = (
    <span className="inline-flex items-center group">
      <Image
        src={src}
        alt="VisaPrep — AI Visa Interview Preparation"
        width={size === "sm" ? 111 : 130}
        height={size === "sm" ? 36 : 42}
        unoptimized
        priority={size === "md"}
        className={`${heightClass} w-auto object-contain transition-transform duration-200 group-hover:scale-[1.015]`}
      />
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
