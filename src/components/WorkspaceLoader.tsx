import Image from "next/image";

interface WorkspaceLoaderProps {
  label?: string;
  fullScreen?: boolean;
}

export function WorkspaceLoader({
  label = "Loading your VisaPrep workspace...",
  fullScreen = false,
}: WorkspaceLoaderProps) {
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
