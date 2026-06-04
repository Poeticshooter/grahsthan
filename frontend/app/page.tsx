import Link from "next/link"
import Logo from "@/components/Logo"

const features = [
  {
    title: "Vedic Birth Chart",
    desc: "Full kundli with planet positions, houses, nakshatra, and Dasha periods. Calculated with Swiss Ephemeris — the gold standard used by astro.com and NASA.",
    icon: "✦",
  },
  {
    title: "Kundli Compatibility",
    desc: "Ashtakoota Guna Milaan for relationship matching. Score two birth charts across 8 categories with our 36-point Vedic compatibility system.",
    icon: "∞",
  },
  {
    title: "Muhurta Calendar",
    desc: "Find the most auspicious dates for weddings, business launches, travel, and more. Powered by real-time planetary position analysis.",
    icon: "◎",
  },
  {
    title: "Numerology Profile",
    desc: "Chaldean numerology: soul number, destiny number, life path, and personality number. Based on your legal name and birth date.",
    icon: "◇",
  },
  {
    title: "Vastu Zone Analysis",
    desc: "Room-by-room Vastu scoring with personalized remedies. Know exactly what to fix in your home or office for positive energy flow.",
    icon: "▣",
  },
  {
    title: "PDF Reports",
    desc: "Download comprehensive PDF reports of your birth chart with all planetary positions, house cusps, and Dasha timelines for offline reference.",
    icon: "⬡",
  },
]

const pricingTiers = [
  { name: "Free", price: "₹0", items: ["Sun & Moon signs", "Ascendant sign", "Nakshatra + Pada", "Lucky number", "Instant preview"], popular: false },
  { name: "Full Report", price: "₹99", items: ["Complete kundli PDF", "9 planet positions", "All 12 house cusps", "Numerology report", "Dasha timeline", "Nakshatra details"], popular: true },
  { name: "Professional", price: "₹299", items: ["Everything in Full", "Vastu zone analysis", "Room-by-room remedies", "Property compatibility", "PDF + interactive", "Priority support"], popular: false },
]

export default function Home() {
  return (
    <main className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/muhurta" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors hidden sm:block">
              Muhurta
            </Link>
            <Link href="/compatibility" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors hidden sm:block">
              Compatibility
            </Link>
            <Link href="/free-chart" className="btn-primary text-sm !py-2 !px-5">
              Free Chart
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent)] opacity-5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#6366f1] opacity-5 rounded-full blur-3xl" />
        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--accent-glow)] border border-[var(--accent)]/20 text-[var(--accent-light)] text-sm font-medium mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            Powered by Swiss Ephemeris (NASA JPL DE431)
          </div>
          <h1 className="section-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 fade-in-up">
            Your Cosmic Blueprint,{" "}
            <span className="gradient-text">Instantly</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[var(--foreground-muted)] max-w-3xl mx-auto mb-10 leading-relaxed fade-in-up" style={{ animationDelay: "0.1s" }}>
            The most accurate Vedic birth chart, compatibility matching, Muhurta calendar, and Vastu mapping — 
            all automated using the same ephemeris data trusted by astro.com and professional astrologers worldwide.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 fade-in-up" style={{ animationDelay: "0.2s" }}>
            <Link href="/free-chart" className="btn-primary text-base sm:text-lg !py-4 !px-10 shadow-lg shadow-[var(--accent)]/20">
              Get Your Free Chart →
            </Link>
            <Link href="/compatibility" className="btn-secondary text-base !py-4 !px-10">
              Check Compatibility
            </Link>
          </div>
          <div className="mt-12 flex items-center justify-center gap-6 sm:gap-10 text-sm text-[var(--foreground-muted)] fade-in-up" style={{ animationDelay: "0.3s" }}>
            {["Swiss Ephemeris", "Lahiri Ayanamsa", "NASA DE431", "Zero API Cost"].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[var(--accent)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 px-4 sm:px-6 border-t border-[var(--border)] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--accent-glow)] to-transparent opacity-30" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16 fade-in-up">
            <span className="badge mb-4">Features</span>
            <h2 className="section-heading">Everything You Need</h2>
            <p className="text-[var(--foreground-muted)] mt-4 max-w-2xl mx-auto">
              Professional-grade Vedic astrology tools, built with the same ephemeris data trusted by the world&apos;s leading astrologers.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((item, i) => (
              <div key={item.title} className="card p-6 sm:p-8 fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <span className="text-2xl mb-4 block text-[var(--accent)]">{item.icon}</span>
                <h3 className="text-lg sm:text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-[var(--foreground-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 px-4 sm:px-6 border-t border-[var(--border)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <span className="badge mb-4">Pricing</span>
            <h2 className="section-heading">Simple, Transparent Pricing</h2>
            <p className="text-[var(--foreground-muted)] mt-4 max-w-2xl mx-auto">
              Start with a free preview. Upgrade when you need deeper insights.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {pricingTiers.map((tier, i) => (
              <div key={tier.name} className={`card p-6 sm:p-8 fade-in-up relative ${tier.popular ? 'gradient-border scale-[1.02]' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold bg-[var(--accent)] text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-bold mb-1">{tier.name}</h3>
                <p className="text-3xl sm:text-4xl font-bold gradient-text mb-6">{tier.price}</p>
                <ul className="space-y-3 mb-8">
                  {tier.items.map((item) => (
                    <li key={item} className="text-sm text-[var(--foreground-muted)] flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-[var(--accent)]/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-[var(--accent)] text-xs">✓</span>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={tier.price === "₹0" ? "/free-chart" : "/buy-report"}
                  className={`w-full py-3 rounded-full text-sm font-semibold text-center block transition-all ${tier.popular ? 'btn-primary' : 'btn-secondary text-center'}`}
                >
                  {tier.price === "₹0" ? "Get Started" : "Buy Now"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-16 px-4 sm:px-6 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="sm:col-span-2 md:col-span-1">
              <Logo size="md" showTagline />
              <p className="text-sm text-[var(--foreground-muted)] mt-4 max-w-xs leading-relaxed">
                Professional Vedic astrology tools powered by Swiss Ephemeris (NASA JPL DE431).
              </p>
            </div>
            {[
              { title: "Tools", links: [["Free Chart", "/free-chart"], ["Compatibility", "/compatibility"], ["Muhurta", "/muhurta"], ["Report", "/buy-report"]] },
              { title: "Learn", links: [["What is Kundli", "#"], ["Nakshatras Guide", "#"], ["Guna Milaan", "#"], ["Vastu Basics", "#"]] },
              { title: "Company", links: [["About", "#"], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Contact", "/contact"]] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-[var(--foreground)] mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-[var(--border)] text-center text-sm text-[var(--foreground-muted)]">
            <p>© 2026 GrahSthan. All calculations powered by Swiss Ephemeris (NASA JPL DE431). Not for medical or legal decisions.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
