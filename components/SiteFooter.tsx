import { Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import {
  BUSINESS_INFO,
  FACILITY_DETAILS,
  SERVICES,
  buildWhatsAppUrl,
} from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="bg-[#0F172A] text-slate-200 pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5">
            <h2 className="font-display text-lg font-bold text-white">
              {BUSINESS_INFO.name}
            </h2>
            <p
              lang="ar"
              dir="rtl"
              className="text-sm text-slate-300 mt-1 text-left"
            >
              {BUSINESS_INFO.arabicName}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-100 tabular-nums">
              <Star
                className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
              <span>
                {BUSINESS_INFO.rating} ★ · {BUSINESS_INFO.reviewCount} Google
                Reviews
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              {FACILITY_DETAILS.join(" · ")}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Verified Services
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href={buildWhatsAppUrl(service)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Direct Dispatch
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <MapPin
                className="h-4 w-4 text-[#38BDF8] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="tabular-nums">{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <Clock
                className="h-4 w-4 text-[#38BDF8] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="tabular-nums">{BUSINESS_INFO.hours}</span>
            </div>
            <div className="pt-1 flex flex-col gap-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#38BDF8] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#38BDF8] transition-colors"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#38BDF8]"
                  aria-hidden="true"
                />
                <span>WhatsApp Online Estimate</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            {BUSINESS_INFO.shortName} · {BUSINESS_INFO.cityCountry}
          </p>
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-white transition-colors"
          >
            View Verified Location on Google Maps
          </a>
        </div>
      </div>
    </footer>
  );
}
