interface CountryFlagProps {
  country: "us" | "uk" | "canada" | "eu" | "au" | "de";
  className?: string;
}

export function CountryFlag({ country, className = "h-3.5 w-5" }: CountryFlagProps) {
  switch (country) {
    case "us":
      return (
        <svg viewBox="0 0 24 16" className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.3" fill="#DC2626" />
          <rect y="4.6" width="24" height="2.3" fill="#DC2626" />
          <rect y="9.2" width="24" height="2.3" fill="#DC2626" />
          <rect y="13.7" width="24" height="2.3" fill="#DC2626" />
          <rect width="10.5" height="9.2" fill="#1E3A8A" />
          <circle cx="3" cy="2.6" r="0.8" fill="#FFFFFF" />
          <circle cx="6.2" cy="2.6" r="0.8" fill="#FFFFFF" />
          <circle cx="4.6" cy="4.6" r="0.8" fill="#FFFFFF" />
          <circle cx="3" cy="6.6" r="0.8" fill="#FFFFFF" />
          <circle cx="6.2" cy="6.6" r="0.8" fill="#FFFFFF" />
        </svg>
      );
    case "uk":
      return (
        <svg viewBox="0 0 24 16" className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`} aria-hidden="true">
          <rect width="24" height="16" fill="#1E3A8A" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#DC2626" strokeWidth="1.4" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.6" />
          <path d="M12 0V16M0 8H24" stroke="#DC2626" strokeWidth="2.6" />
        </svg>
      );
    case "canada":
      return (
        <svg viewBox="0 0 24 16" className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect x="0" width="6" height="16" fill="#DC2626" />
          <rect x="18" width="6" height="16" fill="#DC2626" />
          <path
            d="M12 3.2L13 6L15.4 5.4L14.3 8L15.8 9L13.2 10L12.5 11.4V13.2H11.5V11.4L10.8 10L8.2 9L9.7 8L8.6 5.4L11 6L12 3.2Z"
            fill="#DC2626"
          />
        </svg>
      );
    case "eu":
      return (
        <svg viewBox="0 0 24 16" className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`} aria-hidden="true">
          <rect width="24" height="16" fill="#1D4ED8" />
          <circle cx="12" cy="3.4" r="0.8" fill="#FACC15" />
          <circle cx="12" cy="12.6" r="0.8" fill="#FACC15" />
          <circle cx="7.4" cy="8" r="0.8" fill="#FACC15" />
          <circle cx="16.6" cy="8" r="0.8" fill="#FACC15" />
        </svg>
      );
    case "au":
      return (
        <svg viewBox="0 0 24 16" className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`} aria-hidden="true">
          <rect width="24" height="16" fill="#1E3A8A" />
          <rect width="10" height="8" fill="#1E3A8A" />
          <path d="M0 0L10 8M10 0L0 8" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M5 0V8M0 4H10" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M5 0V8M0 4H10" stroke="#DC2626" strokeWidth="1.2" />
          <circle cx="5" cy="12" r="1.4" fill="#FFFFFF" />
          <circle cx="18" cy="4.2" r="0.9" fill="#FFFFFF" />
          <circle cx="20.2" cy="7.5" r="0.9" fill="#FFFFFF" />
          <circle cx="17.8" cy="11.2" r="0.9" fill="#FFFFFF" />
          <circle cx="15.2" cy="8" r="0.8" fill="#FFFFFF" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 24 16" className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`} aria-hidden="true">
          <rect y="0" width="24" height="5.33" fill="#0F172A" />
          <rect y="5.33" width="24" height="5.34" fill="#DC2626" />
          <rect y="10.67" width="24" height="5.33" fill="#FACC15" />
        </svg>
      );
  }
}
