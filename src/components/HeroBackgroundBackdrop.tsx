export function HeroBackgroundBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Soft luminous base wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#EDF4FF] via-[#F6FAFF] to-white" />

      {/* Atmospheric blur glows */}
      <div className="absolute -top-28 right-[-8%] h-[460px] w-[460px] rounded-full bg-[#2563EB]/16 blur-3xl sm:h-[560px] sm:w-[560px]" />
      <div className="absolute top-12 left-[28%] h-[320px] w-[320px] rounded-full bg-[#38BDF8]/14 blur-3xl" />
      <div className="absolute -bottom-24 -left-16 h-[380px] w-[380px] rounded-full bg-[#0D9488]/12 blur-3xl" />

      {/* Precision dot matrix overlay */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            "radial-gradient(rgba(37, 99, 235, 0.16) 1.1px, transparent 1.1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 62% 38%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 62% 38%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Subtle global consular orbit arcs behind right showcase */}
      <svg
        viewBox="0 0 900 520"
        fill="none"
        className="absolute top-0 right-0 h-full w-full max-w-4xl opacity-80"
        preserveAspectRatio="xMaxYMid slice"
      >
        <defs>
          <linearGradient id="vp-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#0D9488" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <circle
          cx="650"
          cy="240"
          r="210"
          stroke="url(#vp-arc-grad)"
          strokeWidth="1.25"
          strokeDasharray="6 6"
        />
        <circle
          cx="650"
          cy="240"
          r="305"
          stroke="url(#vp-arc-grad)"
          strokeWidth="1"
        />
        <path
          d="M280 420 Q 520 120 860 190"
          stroke="url(#vp-arc-grad)"
          strokeWidth="1.5"
          strokeDasharray="5 7"
        />
        <circle cx="495" cy="212" r="4" fill="#2563EB" fillOpacity="0.24" />
        <circle cx="650" cy="30" r="3.5" fill="#0D9488" fillOpacity="0.26" />
        <circle cx="810" cy="184" r="4" fill="#2563EB" fillOpacity="0.22" />
      </svg>

      {/* Smooth bottom blend into pure white sections */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}
