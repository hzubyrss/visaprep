import * as FlagIcons from "country-flag-icons/react/3x2";

export type SupportedFlagSlug =
  | "us"
  | "uk"
  | "canada"
  | "eu"
  | "au"
  | "de"
  | "pk"
  | "in"
  | "sa"
  | "bd"
  | "es"
  | "fr";

const SLUG_TO_ISO: Record<SupportedFlagSlug, keyof typeof FlagIcons> = {
  us: "US",
  uk: "GB",
  canada: "CA",
  eu: "EU",
  au: "AU",
  de: "DE",
  pk: "PK",
  in: "IN",
  sa: "SA",
  bd: "BD",
  es: "ES",
  fr: "FR",
};

interface IsoCountryFlagProps {
  code?: string | null;
  className?: string;
}

export function IsoCountryFlag({ code, className = "h-3.5 w-5" }: IsoCountryFlagProps) {
  const upper = (code || "").trim().toUpperCase();
  const normalized = (upper === "UK" ? "GB" : upper) as keyof typeof FlagIcons;
  const FlagComponent = FlagIcons[normalized];

  if (!FlagComponent) {
    return (
      <span
        className={`${className} inline-flex shrink-0 items-center justify-center rounded-[2px] border border-slate-200 bg-slate-100 text-[9px] font-bold text-slate-600`}
        aria-hidden="true"
      >
        {upper || "--"}
      </span>
    );
  }

  return (
    <FlagComponent
      aria-hidden="true"
      className={`${className} shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10`}
    />
  );
}

interface CountryFlagProps {
  country: SupportedFlagSlug;
  className?: string;
}

export function CountryFlag({ country, className = "h-3.5 w-5" }: CountryFlagProps) {
  return <IsoCountryFlag code={SLUG_TO_ISO[country]} className={className} />;
}
