import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";

export function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 shadow-lg">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-3 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
        >
          <Phone className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#0369A1] px-3 py-3 text-sm font-semibold text-white hover:bg-[#075985] transition-colors tabular-nums"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp 24/7</span>
        </a>
      </div>
    </div>
  );
}
