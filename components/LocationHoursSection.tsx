import {
  Accessibility,
  Banknote,
  Clock,
  Laptop,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import {
  BUSINESS_INFO,
  FACILITY_DETAILS,
  buildWhatsAppUrl,
} from "@/lib/business";

const FACILITY_ICONS = [Laptop, Banknote, Accessibility] as const;

export function LocationHoursSection() {
  return (
    <section
      id="location-hours"
      aria-labelledby="location-hours-heading"
      className="bg-white py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
            Shop Address, Schedule &amp; Service Details
          </p>
          <h2
            id="location-hours-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] mt-2"
          >
            Al Nuaimia <span className="tabular-nums">2</span> Workshop &amp;{" "}
            <span className="tabular-nums">24/7</span> Dispatch
          </h2>
          <p className="mt-3 text-base text-[#334155]">
            Visit our workshop in {BUSINESS_INFO.neighborhood} or request an
            online estimate for onsite service anywhere in{" "}
            {BUSINESS_INFO.cityCountry}.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 shadow-2xs">
                  <MapPin
                    className="h-5 w-5 text-[#0369A1]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Verified Street Address
                  </p>
                  <p className="font-display text-lg font-bold text-[#0F172A] mt-1 tabular-nums">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]">
                  <Clock
                    className="h-5 w-5 text-[#065F46]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Operating Hours
                  </p>
                  <p className="font-display text-lg font-bold text-[#0F172A] mt-1 tabular-nums">
                    {BUSINESS_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    className="h-10 w-10 shrink-0"
                    aria-hidden="true"
                  >
                    <rect
                      width="40"
                      height="40"
                      rx="10"
                      fill="#F0F9FF"
                      stroke="#BAE6FD"
                    />
                    <path
                      d="M8 20h24M20 8v24"
                      stroke="#7DD3FC"
                      strokeWidth="1.25"
                      strokeDasharray="2 2"
                    />
                    <circle cx="20" cy="20" r="5" fill="#0369A1" />
                    <circle cx="20" cy="20" r="2" fill="#FFFFFF" />
                  </svg>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0F172A] truncate tabular-nums">
                      Emad Building · {BUSINESS_INFO.shopNumber}
                    </p>
                    <p className="text-xs text-[#334155] truncate tabular-nums">
                      {BUSINESS_INFO.neighborhood} · {BUSINESS_INFO.cityCountry}
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#0F172A] shrink-0">
                  Google Maps
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0369A1] px-5 py-3 text-sm font-semibold text-white hover:bg-[#075985] transition-colors shadow-xs"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#0369A1]"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {FACILITY_DETAILS.map((detail, index) => {
              const Icon = FACILITY_ICONS[index];
              return (
                <div
                  key={detail}
                  className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F9FF] border border-sky-100">
                    <Icon
                      className="h-5 w-5 text-[#0369A1]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Verified Facility &amp; Service Policy
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#0F172A] mt-1 tabular-nums">
                      {detail}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
