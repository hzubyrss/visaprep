import { BarChart3, Clock, Languages, Mic, ShieldCheck, Smartphone } from "lucide-react";
import type { LandingTrustItem } from "./types";

const ICON_MAP = {
  shield: ShieldCheck,
  mic: Mic,
  languages: Languages,
  chart: BarChart3,
  clock: Clock,
  smartphone: Smartphone,
};

export function LandingTrustStrip({ items }: { items: LandingTrustItem[] }) {
  if (!items || items.length === 0) return null;

  return (
    <section
      aria-label="Key platform capabilities"
      className="border-b border-[#E2E8F0] bg-[#071D45] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-3.5 ${idx > 0 ? "lg:pl-6" : ""}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#38BDF8] ring-1 ring-white/15">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    {item.eyebrow}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-white">{item.title}</div>
                  <p className="mt-0.5 text-xs leading-5 text-slate-300">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
