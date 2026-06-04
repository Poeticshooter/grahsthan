import type { Metadata, Viewport } from "next"
import "./globals.css"

const siteName = "GrahSthan"
const siteDescription = "The most accurate Vedic birth chart, numerology analysis, Vastu mapping, and Kundli compatibility matching — powered by Swiss Ephemeris (NASA JPL DE431). Get your free chart instantly."
const siteUrl = "https://grahsthan.com"
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || ""

export const viewport: Viewport = {
  themeColor: "#07070d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Vedic Astrology, Numerology & Vastu | Free Birth Chart`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "Vedic astrology", "birth chart", "kundli", "free kundli", "numerology",
    "Chaldean numerology", "Vastu analysis", "guna milaan", "kundli matching",
    "muhurta", "auspicious dates", "astrology API", "Swiss Ephemeris",
    "Nakshatra", "Rashi", "horoscope", "birth chart free", "astrology online",
    "Vedic birth chart calculator", "Indian astrology", "Jyotish",
  ],
  authors: [{ name: "GrahSthan" }],
  creator: "GrahSthan",
  publisher: "GrahSthan",
  category: "astrology",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName,
    title: `${siteName} — Vedic Astrology, Numerology & Vastu | Free Birth Chart`,
    description: siteDescription,
    url: siteUrl,
    images: [{
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: siteName,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Vedic Astrology, Numerology & Vastu`,
    description: siteDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "en-IN": siteUrl,
    },
  },
  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: "black-translucent",
  },
  other: {
    "geo.region": "IN",
    "geo.placename": "India",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: siteName,
  description: siteDescription,
  url: siteUrl,
  applicationCategory: "AstrologyApplication",
  operatingSystem: "All",
  browserRequirements: "Requires JavaScript",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  author: {
    "@type": "Organization",
    name: siteName,
  },
}

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/og-image.png`,
  description: siteDescription,
  foundingDate: "2026",
}

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Free Birth Chart", item: `${siteUrl}/free-chart` },
    { "@type": "ListItem", position: 3, name: "Compatibility", item: `${siteUrl}/compatibility` },
    { "@type": "ListItem", position: 4, name: "Muhurta Calendar", item: `${siteUrl}/muhurta` },
  ],
}

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a Vedic birth chart?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Vedic birth chart (Kundli) is a map of planetary positions at your exact time and place of birth, calculated using the sidereal zodiac system with the Lahiri ayanamsa. It reveals your sun sign, moon sign, ascendant, nakshatra, and planetary influences.",
      },
    },
    {
      "@type": "Question",
      name: "Is the GrahSthan birth chart accurate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. GrahSthan uses Swiss Ephemeris (based on NASA JPL DE431 data), the same ephemeris used by astro.com and professional astrologers worldwide.",
      },
    },
    {
      "@type": "Question",
      name: "What is Ashtakoota Guna Milaan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ashtakoota Guna Milaan is a 36-point Vedic compatibility matching system that compares eight categories (Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoota, Nadi) between two individuals' birth charts to assess relationship compatibility.",
      },
    },
    {
      "@type": "Question",
      name: "What is Muhurta in Vedic astrology?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Muhurta is the Vedic science of choosing auspicious dates and times for important events like weddings, business launches, travel, and house warming ceremonies based on favorable planetary positions.",
      },
    },
    {
      "@type": "Question",
      name: "Is GrahSthan free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! The basic birth chart preview with sun sign, moon sign, ascendant, and nakshatra is completely free. Premium features like detailed PDF reports and in-depth analysis are available at affordable prices.",
      },
    },
  ],
}

import CookieConsent from "@/components/CookieConsent"
import Analytics from "@/components/Analytics"
import { ToastProvider } from "@/components/Toast"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800&display=swap" as="style" />
      </head>
      <body className="scrollbar-thin antialiased">
        <ToastProvider>
          {children}
        </ToastProvider>
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  )
}
