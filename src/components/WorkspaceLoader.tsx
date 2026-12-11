import Image from "next/image";

interface WorkspaceLoaderProps {
  label?: string;
  fullScreen?: boolean;
  overlay?: boolean;
}

export function WorkspaceLoader({
  label = "Loading your VisaPrep workspace...",
  fullScreen = false,
  overlay = false,
}: WorkspaceLoaderProps) {
  if (overlay) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/35 px-4 text-center backdrop-blur-xs"
      >
        <div className="flex flex-col items-center gap-3.5 rounded-3xl border border-[#DBEAFE] bg-white px-7 py-6 shadow-2xl">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#EFF6FF] bg-[#F8FBFF] p-2">
            <Image
              src="/marketing/loading-workspace.gif"
              alt="VisaPrep loading animation"
              width={64}
              height={64}
              unoptimized
              priority
              className="h-16 w-16 object-contain"
            />
          </div>
          <p className="max-w-[240px] text-sm font-bold text-[#0F172A]">{label}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 px-4 text-center ${
        fullScreen ? "min-h-screen bg-[#F8FBFF]" : "py-14"
      }`}
    >
      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#DBEAFE] bg-white p-2 shadow-[0_12px_32px_-12px_rgba(37,99,235,0.28)]">
        <Image
          src="/marketing/loading-workspace.gif"
          alt="VisaPrep loading animation"
          width={64}
          height={64}
          unoptimized
          priority
          className="h-16 w-16 object-contain"
        />
      </div>
      <p className="text-sm font-semibold text-[#475569]">{label}</p>
    </div>
  );
}
