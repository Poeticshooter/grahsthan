import type { Metadata } from "next"
import Link from "next/link"
import Logo from "@/components/Logo"

export const metadata: Metadata = {
  title: "Contact Us — GrahSthan Vedic Astrology Support",
  description: "Get in touch with the GrahSthan team. For support, feedback, or partnership inquiries, reach out via email or the contact form.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo size="md" />
          <Link href="/" className="btn-secondary text-sm !py-2 !px-5">← Home</Link>
        </div>
      </nav>

      <section className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10 fade-in-up">
            <span className="badge mb-4">Get in Touch</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 font-[family-name:var(--font-display)]">
              Contact Us
            </h1>
            <p className="text-[var(--foreground-muted)] max-w-lg mx-auto">
              Have a question, feedback, or partnership idea? We&apos;d love to hear from you.
            </p>
          </div>

          <div className="card p-6 sm:p-8 fade-in-up" style={{ animationDelay: "0.1s" }}>
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="label">Name</label>
                <input id="name" type="text" className="input-field" placeholder="Your name" required />
              </div>
              <div>
                <label htmlFor="email" className="label">Email</label>
                <input id="email" type="email" className="input-field" placeholder="you@example.com" required />
              </div>
              <div>
                <label htmlFor="subject" className="label">Subject</label>
                <select id="subject" className="input-field">
                  <option>Support</option>
                  <option>Feedback</option>
                  <option>Partnership</option>
                  <option>Bug Report</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="label">Message</label>
                <textarea id="message" rows={5} className="input-field resize-y" placeholder="How can we help you?" required />
              </div>
              <button type="submit" className="btn-primary w-full text-base !py-3.5">
                Send Message
              </button>
            </form>
          </div>

          <div className="mt-8 text-center text-sm text-[var(--foreground-muted)] fade-in-up" style={{ animationDelay: "0.2s" }}>
            <p className="mb-1">Prefer email?</p>
            <a href="mailto:support@grahsthan.com" className="text-[var(--accent)] hover:underline">
              support@grahsthan.com
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
