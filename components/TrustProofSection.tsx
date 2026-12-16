import {
  BadgeCheck,
  Clock,
  ExternalLink,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
} from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";

const VERIFIED_TRUST_PILLARS = [
  {
    title: "Punctual Arrival",
    detail: "Dependable dispatch timing across Ajman, open 24 hours Monday to Sunday.",
    icon: Clock,
  },
  {
    title: "Honest Diagnostics",
    detail: "Straightforward troubleshooting focused on fixing only what is wrong.",
    icon: ShieldCheck,
  },
  {
    title: "Fair Pricing",
    detail: "Transparent cash-only estimates with online quote options before work begins.",
    icon: BadgeCheck,
  },
  {
    title: "Quick AC Service",
    detail: "Experienced technical work by Mr. Fahad and team for AC and home systems.",
    icon: Wrench,
  },
] as const;

export function TrustProofSection() {
  return (
    <section
      id="trust-proof"
      aria-labelledby="trust-proof-heading"
      className="bg-[#F8FAFC] py-14 sm:py-18 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-2xl bg-[#0F172A] text-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-200">
                <Star
                  className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
                <span>Verified Google Maps Reputation</span>
              </div>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums text-white">
                  {BUSINESS_INFO.rating}
                </span>
                <div className="flex flex-col">
                  <span
                    className="text-amber-400 text-lg leading-none"
                    aria-label={`${BUSINESS_INFO.rating} out of 5 stars`}
                  >
                    ★ ★ ★ ★ ★
                  </span>
                  <span className="text-sm font-medium text-slate-300 mt-1.5 tabular-nums">
                    Across {BUSINESS_INFO.reviewCount} verified Google reviews
                  </span>
                </div>
              </div>

              <p className="mt-6 text-base text-slate-200 leading-relaxed">
                {BUSINESS_INFO.leadTechnicianProof}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-100 transition-colors"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-semibold text-white hover:border-slate-400 transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                Mr. Fahad &amp; Technical Team
              </p>
              <h2
                id="trust-proof-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] mt-2"
              >
                Trusted Across Ajman for Honest Diagnostics
              </h2>
              <p className="mt-3 text-base text-[#334155]">
                Customers across Ajman consistently highlight the practical,
                straightforward approach led by Mr. Fahad—diagnosing the actual
                fault cleanly without unnecessary work.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VERIFIED_TRUST_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl bg-white border border-slate-200 p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F9FF] border border-sky-100">
                        <Icon
                          className="h-4 w-4 text-[#0369A1]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0F172A]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm text-[#334155] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white border border-slate-200 px-5 py-4">
              <p className="text-sm font-medium text-[#0F172A]">
                Need Mr. Fahad&apos;s team to inspect an AC or kitchen/home issue?
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:text-[#075985] transition-colors"
              >
                <span>Message on WhatsApp</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
