import type { Metadata } from "next"
import CompatibilityForm from "./CompatibilityForm"

export const metadata: Metadata = {
  title: "Kundli Compatibility Matching — Ashtakoota Guna Milaan | 36-Point System",
  description: "Check Vedic compatibility between two people using the traditional Ashtakoota Guna Milaan system. 8 categories, 36 points — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoota, Nadi.",
  openGraph: {
    title: "Kundli Compatibility Matching — Ashtakoota Guna Milaan",
    description: "Match two birth charts across 8 categories using the traditional 36-point Vedic compatibility system.",
  },
}

export default function Page() {
  return <CompatibilityForm />
}
