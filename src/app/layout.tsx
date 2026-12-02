import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteChrome, RouteFrame } from "@/components/RouteChrome";
import { site } from "@/config/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "DPSMUN 2026 | The Best Is Back | DPS Ranipur, Haridwar",
  description:
    "The third edition of DPSMUN takes over Delhi Public School, Ranipur, Haridwar on 15th, 16th and 17th October 2026. Junior MUN for classes 6 to 8 on 15th October, main conference for classes 9 to 12 on 16th and 17th. Delegate registrations are open now.",
  keywords: [
    "DPSMUN",
    "MUN Haridwar",
    "Model United Nations Uttarakhand",
    "DPS Ranipur",
    "school MUN India",
  ],
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    title: "DPSMUN 2026 | The Best Is Back",
    description:
      "Three days of fierce debate and unforgettable socials at Delhi Public School, Ranipur, Haridwar. 15th, 16th and 17th October 2026.",
    url: site.url,
    siteName: "DPSMUN Haridwar",
    images: [{ url: "/photos/DcTEzbtJHCV_cover.jpg", width: 1080, height: 1920 }],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070b16",
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "DPSMUN 2026, Third Edition",
  description:
    "The third edition of the Delhi Public School Model United Nations, Ranipur, Haridwar. Junior MUN for classes 6 to 8 on 15th October, main conference for classes 9 to 12 on 16th and 17th October.",
  startDate: "2026-10-15",
  endDate: "2026-10-17",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [`${site.url}/photos/DcTEzbtJHCV_cover.jpg`],
  url: site.url,
  location: {
    "@type": "Place",
    name: "Delhi Public School, Ranipur",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Haridwar",
      addressRegion: "Uttarakhand",
      addressCountry: "IN",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "DPSMUN, Delhi Public School Ranipur Haridwar",
    url: site.url,
  },
  offers: {
    "@type": "Offer",
    name: "Delegate registration",
    url: site.registerUrl,
    availability: "https://schema.org/InStock",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
        <SiteChrome />
        <RouteFrame>{children}</RouteFrame>
        <div className="noise-overlay" aria-hidden />
      </body>
    </html>
  );
}
