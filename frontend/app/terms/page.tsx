import type { Metadata } from "next"
import Link from "next/link"
import Logo from "@/components/Logo"

export const metadata: Metadata = {
  title: "Terms of Service — GrahSthan",
  description: "GrahSthan Terms of Service. By using our Vedic astrology services, you agree to these terms governing use, payments, and disclaimers.",
}

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo size="md" />
          <Link href="/" className="btn-secondary text-sm !py-2 !px-5">← Home</Link>
        </div>
      </nav>

      <section className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto prose prose-invert">
          <div className="text-center mb-12 fade-in-up">
            <span className="badge mb-4">Legal</span>
            <h1 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-display)]">Terms of Service</h1>
            <p className="text-[var(--foreground-muted)] mt-2">Last updated: June 3, 2026</p>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[var(--foreground-muted)] fade-in-up" style={{ animationDelay: "0.1s" }}>
            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">1. Acceptance of Terms</h2>
              <p>By accessing or using GrahSthan, you agree to be bound by these Terms of Service. If you do not agree, do not use the service.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">2. Service Description</h2>
              <p>GrahSthan provides Vedic astrology calculations including birth charts, compatibility matching, Muhurta calendars, numerology profiles, and Vastu analysis. These are computational tools based on the Swiss Ephemeris (NASA JPL DE431) and are provided for informational and entertainment purposes.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">3. Disclaimer — Not Professional Advice</h2>
              <p>GrahSthan is not a substitute for professional astrological, financial, legal, or medical advice. Astrology readings and compatibility scores are generated algorithmically and should not be the sole basis for life decisions, including but not limited to marriage, business investments, medical treatment, or legal matters.</p>
              <p className="mt-2 font-semibold text-[var(--warning)]">By using this service, you acknowledge that all astrological computations are for entertainment and informational purposes only.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">4. User Responsibilities</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>You must be at least 13 years of age to use this service</li>
                <li>You agree not to misuse the API (e.g., excessive requests, scraping)</li>
                <li>You are responsible for the accuracy of the birth details you provide</li>
                <li>You agree not to use the service for any unlawful purpose</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">5. Payments & Refunds</h2>
              <p>Paid reports are one-time purchases processed through Razorpay. Due to the digital nature of our products, all sales are final. Refund requests are evaluated on a case-by-case basis for technical issues preventing delivery.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">6. Intellectual Property</h2>
              <p>The GrahSthan name, logo, and brand assets are our trademarks. The Swiss Ephemeris is used under license from Astrodienst AG. You may not reproduce, distribute, or create derivative works from our service without permission.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">7. Limitation of Liability</h2>
              <p>GrahSthan and its operators shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of the service. The service is provided &quot;as is&quot; without warranty of any kind.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">8. Changes to Terms</h2>
              <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Continued use of the service after changes constitutes acceptance of the new terms.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">9. Contact</h2>
              <p>For questions about these terms: <a href="mailto:support@grahsthan.com" className="text-[var(--accent)] hover:underline">support@grahsthan.com</a></p>
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}
