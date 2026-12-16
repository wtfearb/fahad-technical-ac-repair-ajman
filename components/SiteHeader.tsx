import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";

export function SiteHeader() {
  const defaultWhatsappHref = buildWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-3 min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded-lg"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-white border border-slate-800 shadow-xs">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-[#38BDF8]"
              aria-hidden="true"
            >
              <path
                d="M12 3v18M3 12h18M5.64 5.64l12.72 12.72M18.36 5.64L5.64 18.36"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <circle cx="12" cy="12" r="2.5" fill="#0F172A" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display font-bold text-sm sm:text-base text-[#0F172A] truncate group-hover:text-[#0369A1] transition-colors">
                {BUSINESS_INFO.shortName}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#065F46] border border-[#A7F3D0] tabular-nums shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" aria-hidden="true" />
                Open 24 Hours
              </span>
            </div>
            <p
              lang="ar"
              dir="rtl"
              className="text-xs text-slate-600 truncate mt-0.5 text-left"
            >
              {BUSINESS_INFO.arabicName}
            </p>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <a
            href="#services"
            className="text-sm font-semibold text-[#334155] hover:text-[#0369A1] transition-colors"
          >
            Services
          </a>
          <a
            href="#trust-proof"
            className="text-sm font-semibold text-[#334155] hover:text-[#0369A1] transition-colors"
          >
            Mr. Fahad
          </a>
          <a
            href="#location-hours"
            className="text-sm font-semibold text-[#334155] hover:text-[#0369A1] transition-colors"
          >
            Location
          </a>
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors tabular-nums"
          >
            <Phone className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
            Call {BUSINESS_INFO.phoneDisplay}
          </a>
          <a
            href={defaultWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0369A1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#075985] transition-colors shadow-xs"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Estimate
          </a>
        </div>
      </div>
    </header>
  );
}
