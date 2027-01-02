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
  const heightClass = size === "sm" ? "h-9 sm:h-10" : "h-10 sm:h-11";
  const src = inverted
    ? "/images/brand/visaprepai-logo-inverted.webp"
    : "/images/brand/visaprepai-logo.webp";

  const content = (
    <span className="inline-flex items-center group">
      <Image
        src={src}
        alt="VisaPrepAI — Practice, Prepare, Pass with Confidence"
        width={size === "sm" ? 132 : 148}
        height={size === "sm" ? 40 : 45}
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
