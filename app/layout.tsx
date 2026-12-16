import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS_INFO } from "@/lib/business";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const PAGE_TITLE = `${BUSINESS_INFO.name} | 24/7 Emergency AC Dispatch in ${BUSINESS_INFO.neighborhood}`;
const PAGE_DESCRIPTION = `${BUSINESS_INFO.name} — ${BUSINESS_INFO.rating}★ (${BUSINESS_INFO.reviewCount} Google Reviews) in ${BUSINESS_INFO.neighborhood}. 24/7 Emergency AC Dispatch, honest diagnostics by Mr. Fahad & team, online estimates, and onsite repairs. Call ${BUSINESS_INFO.phoneDisplay}.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "website",
    locale: "en_AE",
    siteName: BUSINESS_INFO.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} overflow-x-hidden`}
    >
      <body className="font-sans antialiased bg-white text-[#334155] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
