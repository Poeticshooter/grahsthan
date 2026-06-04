import type { Metadata } from "next"
import Link from "next/link"
import Logo from "@/components/Logo"

export const metadata: Metadata = {
  title: "Privacy Policy — GrahSthan",
  description: "GrahSthan Privacy Policy. Learn how we collect, use, and protect your personal data when you use our Vedic astrology services.",
}

export default function PrivacyPage() {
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
            <h1 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-display)]">Privacy Policy</h1>
            <p className="text-[var(--foreground-muted)] mt-2">Last updated: June 3, 2026</p>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[var(--foreground-muted)] fade-in-up" style={{ animationDelay: "0.1s" }}>
            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">1. Information We Collect</h2>
              <p>When you use GrahSthan, we collect:</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong>Birth details</strong> — date, time, latitude, longitude (only for chart computation)</li>
                <li><strong>Payment data</strong> — processed via Razorpay; we never store full card details</li>
                <li><strong>Usage data</strong> — page views, feature interactions, error reports (via optional analytics)</li>
                <li><strong>Contact data</strong> — name, email, and message when you use our contact form</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">2. How We Use Your Data</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>To compute birth charts, compatibility scores, and Muhurta calendars</li>
                <li>To process payments and deliver PDF reports</li>
                <li>To improve our services via aggregated analytics</li>
                <li>To respond to support inquiries</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">3. Data Storage & Retention</h2>
              <p>GrahSthan is a stateless service. Birth chart data is computed in real-time and is not stored on our servers. Payment records are retained by Razorpay per their data retention policy. We retain contact form submissions for up to 12 months.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">4. Data Sharing</h2>
              <p>We do not sell your personal data. We share data only with:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Razorpay</strong> — payment processing (their Privacy Policy applies)</li>
                <li><strong>PostHog</strong> — optional product analytics (anonymized)</li>
                <li><strong>Sentry</strong> — error monitoring (no personal data included)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">5. Your Rights (GDPR & CCPA)</h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Access the personal data we hold about you</li>
                <li>Request deletion of your data</li>
                <li>Withdraw consent for analytics cookies</li>
                <li>Request a copy of your data in portable format</li>
              </ul>
              <p className="mt-2">To exercise these rights, email us at <a href="mailto:support@grahsthan.com" className="text-[var(--accent)] hover:underline">support@grahsthan.com</a>.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">6. Cookies</h2>
              <p>We use minimal cookies for essential functionality and optional analytics. You can manage your cookie preferences via the cookie consent banner. No tracking cookies are set without your consent.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">7. Security</h2>
              <p>All data transmitted between your browser and our servers is encrypted via HTTPS. Payment data is handled directly by Razorpay in their PCI-DSS compliant environment.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--foreground)]">8. Contact</h2>
              <p>For privacy-related inquiries:</p>
              <p className="mt-1">Email: <a href="mailto:support@grahsthan.com" className="text-[var(--accent)] hover:underline">support@grahsthan.com</a></p>
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}
