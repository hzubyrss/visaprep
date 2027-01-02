import Image from "next/image";
import Link from "next/link";

interface VisaPrepLogoProps {
  href?: string;
  subtitle?: string;
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}

export function VisaPrepLogo({
  href = "/",
  size = "md",
  inverted = false,
}: VisaPrepLogoProps) {
  const heightClass =
    size === "sm"
      ? "h-10 sm:h-11"
      : size === "lg"
        ? "h-12 sm:h-[60px] lg:h-[64px]"
        : "h-11 sm:h-[54px] lg:h-[58px]";

  const dimensions =
    size === "sm"
      ? { width: 134, height: 44 }
      : size === "lg"
        ? { width: 194, height: 64 }
        : { width: 176, height: 58 };

  const src = inverted
    ? "/images/brand/visaprepai-logo-inverted.webp"
    : "/images/brand/visaprepai-logo.webp";

  const content = (
    <span className="inline-flex items-center group">
      <Image
        src={src}
        alt="VisaPrep — AI Visa Interview Preparation"
        width={dimensions.width}
        height={dimensions.height}
        unoptimized
        priority={size !== "sm"}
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
