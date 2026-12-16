import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  BUSINESS_INFO,
  FACILITY_DETAILS,
  buildWhatsAppUrl,
} from "@/lib/business";
import { WhatsAppEstimateSelector } from "@/components/WhatsAppEstimateSelector";

export function HeroSection() {
  const defaultWhatsappHref = buildWhatsAppUrl();

  return (
    <section className="relative bg-[#F8FAFC] border-b border-slate-200 overflow-hidden">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
      >
        <defs>
          <pattern
            id="technical-grid"
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 36 0 L 0 0 0 36"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#technical-grid)" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#0F172A] shadow-2xs">
                <Star
                  className="h-3.5 w-3.5 fill-amber-400 text-amber-500 shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{BUSINESS_INFO.rating} ★</span>
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">
                  {BUSINESS_INFO.reviewCount} Google Reviews
                </span>
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span>{BUSINESS_INFO.neighborhood}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#065F46] tabular-nums">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.hoursShort}</span>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0F172A] leading-[1.12] mt-5">
              <span className="tabular-nums">24/7</span> Emergency AC Repair &amp;
              Maintenance in Ajman
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#334155] leading-relaxed max-w-2xl">
              Led by Mr. Fahad and the technical team at Al Nuaimia{" "}
              <span className="tabular-nums">2</span>, delivering punctual arrival,
              honest diagnostics that fix only what is wrong, online estimates, and
              onsite service across {BUSINESS_INFO.cityCountry}.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0369A1] px-6 py-3.5 text-base font-semibold text-white hover:bg-[#075985] transition-colors shadow-xs tabular-nums"
              >
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={defaultWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white border border-slate-300 px-6 py-3.5 text-base font-semibold text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors shadow-2xs"
              >
                <MessageCircle
                  className="h-5 w-5 text-[#0369A1] shrink-0"
                  aria-hidden="true"
                />
                <span>WhatsApp 24/7 Dispatch</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-start gap-2.5 rounded-xl bg-white border border-slate-200 p-3.5">
                <ShieldCheck
                  className="h-4 w-4 text-[#0369A1] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold text-[#0F172A]">
                    Honest Diagnostics
                  </p>
                  <p className="text-xs text-[#334155] mt-0.5">
                    Fixing only what is wrong
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-white border border-slate-200 p-3.5">
                <CheckCircle2
                  className="h-4 w-4 text-[#0369A1] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold text-[#0F172A]">
                    Online &amp; Onsite
                  </p>
                  <p className="text-xs text-[#334155] mt-0.5">
                    {FACILITY_DETAILS[0]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-white border border-slate-200 p-3.5">
                <Clock
                  className="h-4 w-4 text-[#0369A1] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold text-[#0F172A] tabular-nums">
                    {BUSINESS_INFO.shopNumber} · Al Nuaimia 2
                  </p>
                  <p className="text-xs text-[#334155] mt-0.5">
                    {FACILITY_DETAILS[1]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <WhatsAppEstimateSelector />
          </div>
        </div>
      </div>
    </section>
  );
}
