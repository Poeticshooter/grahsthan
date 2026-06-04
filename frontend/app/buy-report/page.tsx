import type { Metadata } from "next"
import BuyReportHandler from "./BuyReportContent"

export const metadata: Metadata = {
  title: "Full Vedic Birth Chart Report — 9 Planets, 12 Houses & Dasha",
  description: "Unlock your complete Vedic birth chart with all 9 planet positions, 12 house cusps, Vimshottari Dasha timeline, retrograde indicators, and downloadable PDF report. One-time payment of ₹99.",
  openGraph: {
    title: "Full Vedic Birth Chart Report — Premium Kundli Analysis",
    description: "Complete birth chart with all planets, houses, and Dasha periods. Includes downloadable PDF. One-time payment of ₹99.",
  },
}

export default function Page() {
  return <BuyReportHandler />
}
