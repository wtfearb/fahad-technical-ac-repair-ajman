import { Radio } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

export function TopPreviewBanner() {
  return (
    <div className="w-full bg-[#0F172A] text-slate-100 border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-center text-xs sm:text-sm font-medium tracking-wide">
        <Radio className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
        <span>
          Preview Concept Built for {BUSINESS_INFO.shortName} — Live{" "}
          <span className="tabular-nums">24/7</span> Dispatch Demo
        </span>
      </div>
    </div>
  );
}
