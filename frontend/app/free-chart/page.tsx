import type { Metadata } from "next"
import FreeChartForm from "./FreeChartForm"

export const metadata: Metadata = {
  title: "Free Vedic Birth Chart — Sun Sign, Moon Sign, Nakshatra & Ascendant",
  description: "Get your free Vedic birth chart instantly. Sun sign, moon sign, ascendant, Nakshatra, and Nakshatra lord — powered by Swiss Ephemeris (NASA JPL DE431). No account needed.",
  openGraph: {
    title: "Free Vedic Birth Chart — Instant Kundli Preview",
    description: "Enter your birth details for an instant cosmic preview. Free, no account required.",
  },
}

export default function Page() {
  return <FreeChartForm />
}
