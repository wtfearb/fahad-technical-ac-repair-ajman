import {
  ArrowUpRight,
  Home,
  MessageCircle,
  Settings2,
  Sparkles,
  ThermometerSnowflake,
  Wrench,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICE_ITEMS,
  type ServiceIconKey,
  buildWhatsAppUrl,
} from "@/lib/business";

function ServiceIcon({ icon }: { icon: ServiceIconKey }) {
  const className = "h-5 w-5 text-[#0369A1]";

  switch (icon) {
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "thermometer":
      return <ThermometerSnowflake className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "settings":
      return <Settings2 className={className} aria-hidden="true" />;
    case "home":
      return <Home className={className} aria-hidden="true" />;
  }
}

export function ServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-14 sm:py-18 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
            Verified Technical Services
          </p>
          <h2
            id="services-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] mt-2"
          >
            AC &amp; Technical Maintenance Across Ajman
          </h2>
          <p className="mt-3 text-base text-[#334155]">
            Complete air conditioning and onsite home technical services provided
            by {BUSINESS_INFO.shortName}, backed by{" "}
            <span className="tabular-nums">24-hour</span> availability every day
            of the week.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {SERVICE_ITEMS.map((service, index) => {
            const colSpanClass =
              index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <article
                key={service.id}
                className={`${colSpanClass} flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 hover:border-[#0284C7] hover:bg-white transition-colors`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-slate-200 shadow-2xs">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <span className="text-xs font-semibold text-slate-600 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F172A] mt-5">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80">
                  <a
                    href={buildWhatsAppUrl(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:text-[#075985] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Request Estimate on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
