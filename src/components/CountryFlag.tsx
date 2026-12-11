import * as FlagIcons3x2 from "country-flag-icons/react/3x2";
import * as FlagIcons1x1 from "country-flag-icons/react/1x1";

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

const SLUG_TO_ISO: Record<SupportedFlagSlug, keyof typeof FlagIcons3x2> = {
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
  circular?: boolean;
}

export function IsoCountryFlag({
  code,
  className = "h-3.5 w-5",
  circular = false,
}: IsoCountryFlagProps) {
  const upper = (code || "").trim().toUpperCase();
  const normalized = (upper === "UK" ? "GB" : upper) as keyof typeof FlagIcons3x2;
  const FlagComponent = circular
    ? FlagIcons1x1[normalized as keyof typeof FlagIcons1x1]
    : FlagIcons3x2[normalized];

  if (!FlagComponent) {
    return (
      <span
        className={`${className} inline-flex shrink-0 items-center justify-center ${
          circular ? "rounded-full" : "rounded-[2px]"
        } border border-slate-200 bg-slate-100 text-[9px] font-bold text-slate-600`}
        aria-hidden="true"
      >
        {upper || "--"}
      </span>
    );
  }

  return (
    <FlagComponent
      aria-hidden="true"
      className={`${className} shrink-0 overflow-hidden ${
        circular ? "rounded-full ring-2 ring-[#EFF6FF] shadow-xs" : "rounded-[2px] ring-1 ring-black/10"
      }`}
    />
  );
}

interface CountryFlagProps {
  country: SupportedFlagSlug;
  className?: string;
  circular?: boolean;
}

export function CountryFlag({
  country,
  className = "h-3.5 w-5",
  circular = false,
}: CountryFlagProps) {
  return <IsoCountryFlag code={SLUG_TO_ISO[country]} className={className} circular={circular} />;
}

const LANGUAGE_TO_FLAG_ISO: Record<string, string> = {
  en: "US",
  "en-us": "US",
  "en-gb": "GB",
  ur: "PK",
  hi: "IN",
  ar: "SA",
  pa: "IN",
  bn: "BD",
  es: "ES",
  fr: "FR",
  "pt-br": "BR",
  pt: "PT",
  "zh-hans": "CN",
  zh: "CN",
  fil: "PH",
  tl: "PH",
  de: "DE",
  tr: "TR",
  it: "IT",
  id: "ID",
  vi: "VN",
  ru: "RU",
  ja: "JP",
  ko: "KR",
  fa: "IR",
};

export function getFlagIsoForLanguage(langCode?: string | null): string {
  if (!langCode) return "US";
  const normalized = langCode.trim().toLowerCase();
  if (LANGUAGE_TO_FLAG_ISO[normalized]) {
    return LANGUAGE_TO_FLAG_ISO[normalized];
  }
  const base = normalized.split("-")[0];
  return LANGUAGE_TO_FLAG_ISO[base] || "US";
}
