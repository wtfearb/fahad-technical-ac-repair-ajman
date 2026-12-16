export const BUSINESS_INFO = {
  name: "Fahad Technical AC Repair Ajman AC Maintenance Services",
  shortName: "Fahad Technical AC Repair Ajman",
  arabicName: "فهد للخدمات الفنية و صيانة و إصلاح المكيفات",
  cityCountry: "Ajman, United Arab Emirates",
  address: "Emad building - shop # 102 - 2 Al Nuaimia - Ajman - United Arab Emirates",
  neighborhood: "Al Nuaimia 2, Ajman",
  shopNumber: "Shop #102",
  hours: "Mon–Sun: Open 24 hours (24/7 Emergency AC Dispatch)",
  hoursShort: "Open 24 Hours (Mon–Sun)",
  phoneDisplay: "+971 58 945 8667",
  phoneHref: "tel:+971589458667",
  whatsappBase: "https://wa.me/971589458667",
  rating: 4.6,
  reviewCount: 117,
  leadTechnicianProof:
    "Reviewers consistently praise Mr. Fahad and the team for punctual arrival, honest diagnostics (fixing only what is wrong), fair pricing, and quick AC service across Ajman.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Emad+building+shop+102+Al+Nuaimia+2+Ajman+United+Arab+Emirates",
} as const;

export const STRUCTURED_ADDRESS = {
  streetAddress: "Emad building - shop # 102 - 2 Al Nuaimia",
  addressLocality: "Ajman",
  addressCountry: "AE",
} as const;

export const SERVICES = [
  "24/7 AC Repair & Emergency Maintenance",
  "AC Gas Filling & Cooling Restoration",
  "AC Cleaning & Preventive Servicing",
  "AC Installation & Setup",
  "Onsite Kitchen & Home Technical Repairs",
] as const;

export type ServiceName = (typeof SERVICES)[number];

export type ServiceIconKey =
  | "wrench"
  | "thermometer"
  | "sparkles"
  | "settings"
  | "home";

export interface ServiceItem {
  readonly id: string;
  readonly name: ServiceName;
  readonly shortLabel: string;
  readonly description: string;
  readonly icon: ServiceIconKey;
}

export const SERVICE_ITEMS: readonly ServiceItem[] = [
  {
    id: "ac-repair",
    name: SERVICES[0],
    shortLabel: "AC Repair",
    description:
      "Round-the-clock fault diagnostics, emergency AC repair, and dependable maintenance across Ajman.",
    icon: "wrench",
  },
  {
    id: "ac-gas-filling",
    name: SERVICES[1],
    shortLabel: "AC Gas Filling",
    description:
      "Accurate refrigerant refilling and cooling restoration when your air conditioning loses cooling performance.",
    icon: "thermometer",
  },
  {
    id: "ac-cleaning",
    name: SERVICES[2],
    shortLabel: "AC Cleaning",
    description:
      "Thorough AC cleaning and preventive servicing to support steady airflow and clean indoor cooling.",
    icon: "sparkles",
  },
  {
    id: "ac-installation",
    name: SERVICES[3],
    shortLabel: "AC Installation",
    description:
      "Clean, properly configured AC installation and unit setup for residential and commercial spaces in Ajman.",
    icon: "settings",
  },
  {
    id: "kitchen-home-repairs",
    name: SERVICES[4],
    shortLabel: "Kitchen & Home Technical Repair",
    description:
      "Direct onsite kitchen and home technical repairs handled with honest diagnostics at your location.",
    icon: "home",
  },
] as const;

export const FACILITY_DETAILS = [
  "Online estimates & onsite services available",
  "Cash-only payments",
  "Wheelchair-accessible entrance at Al Nuaimia 2 shop",
] as const;

export type FacilityDetail = (typeof FACILITY_DETAILS)[number];

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello, I would like an AC/technical repair estimate in Ajman.";

export function buildWhatsAppUrl(service?: string, area?: string): string {
  const cleanService = service?.trim();
  const cleanArea = area?.trim();

  let message: string;
  if (cleanService && cleanArea) {
    message = `Hello, I would like an estimate for ${cleanService} in ${cleanArea}, Ajman.`;
  } else if (cleanService) {
    message = `Hello, I would like an estimate for ${cleanService} in Ajman.`;
  } else if (cleanArea) {
    message = `Hello, I would like an AC/technical repair estimate in ${cleanArea}, Ajman.`;
  } else {
    message = DEFAULT_WHATSAPP_MESSAGE;
  }

  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}
