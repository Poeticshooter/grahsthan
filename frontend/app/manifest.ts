import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GrahSthan — Vedic Astrology & Numerology",
    short_name: "GrahSthan",
    description: "Free Vedic birth chart, numerology, Vastu analysis & Kundli compatibility matching.",
    start_url: "/",
    display: "standalone",
    background_color: "#07070d",
    theme_color: "#a78bfa",
    orientation: "portrait-primary",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
    ],
  }
}
