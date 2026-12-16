import {
  BUSINESS_INFO,
  SERVICES,
  STRUCTURED_ADDRESS,
} from "@/lib/business";
import { TopPreviewBanner } from "@/components/TopPreviewBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { ServicesGrid } from "@/components/ServicesGrid";
import { TrustProofSection } from "@/components/TrustProofSection";
import { LocationHoursSection } from "@/components/LocationHoursSection";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileStickyBar } from "@/components/MobileStickyBar";

function buildHvacJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: BUSINESS_INFO.name,
    alternateName: BUSINESS_INFO.arabicName,
    telephone: BUSINESS_INFO.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: STRUCTURED_ADDRESS.streetAddress,
      addressLocality: STRUCTURED_ADDRESS.addressLocality,
      addressCountry: STRUCTURED_ADDRESS.addressCountry,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS_INFO.rating,
      reviewCount: BUSINESS_INFO.reviewCount,
    },
    paymentAccepted: "Cash",
    hasMap: BUSINESS_INFO.mapsUrl,
    areaServed: BUSINESS_INFO.cityCountry,
    makesOffer: SERVICES.map((serviceName) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: serviceName,
      },
    })),
  };
}

export default function HomePage() {
  const jsonLd = buildHvacJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TopPreviewBanner />
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesGrid />
        <TrustProofSection />
        <LocationHoursSection />
      </main>
      <SiteFooter />
      <MobileStickyBar />
    </>
  );
}
