interface CountryFlagProps {
  country: "us" | "uk" | "canada" | "eu";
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
          <circle cx="15.3" cy="4.7" r="0.8" fill="#FACC15" />
          <circle cx="16.6" cy="8" r="0.8" fill="#FACC15" />
          <circle cx="15.3" cy="11.3" r="0.8" fill="#FACC15" />
          <circle cx="12" cy="12.6" r="0.8" fill="#FACC15" />
          <circle cx="8.7" cy="11.3" r="0.8" fill="#FACC15" />
          <circle cx="7.4" cy="8" r="0.8" fill="#FACC15" />
          <circle cx="8.7" cy="4.7" r="0.8" fill="#FACC15" />
        </svg>
      );
  }
}
