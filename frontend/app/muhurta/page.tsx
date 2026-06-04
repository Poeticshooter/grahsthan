import type { Metadata } from "next"
import MuhurtaForm from "./MuhurtaForm"

export const metadata: Metadata = {
  title: "Muhurta Calendar — Find Auspicious Dates for Events | Vedic Electional Astrology",
  description: "Find the most auspicious dates for weddings, business launches, travel, house warming, and naming ceremonies. Powered by Nakshatra positions, weekday strengths, and planetary conditions.",
  openGraph: {
    title: "Muhurta Calendar — Auspicious Date Finder",
    description: "Find the most auspicious dates for your important events based on Vedic electional astrology.",
  },
}

export default function Page() {
  return <MuhurtaForm />
}
