"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import Logo from "@/components/Logo"
import ErrorBoundary from "@/components/ErrorBoundary"
import { apiPost } from "@/lib/api"

interface ChartPreview {
  sun_sign: string
  moon_sign: string
  ascendant_sign: string
  moon_nakshatra: string
  moon_nakshatra_lord: string
}

export default function FreeChartForm() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ChartPreview | null>(null)
  const [error, setError] = useState("")
  const [dob, setDob] = useState("")
  const [hours, setHours] = useState("12:00")
  const [lat, setLat] = useState("")
  const [lng, setLng] = useState("")

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setResult(null)
    try {
      const [h, m] = hours.split(":").map(Number)
      const payload = { dob, hours: h + m / 60, lat: parseFloat(lat) || 28.61, lng: parseFloat(lng) || 77.21, tz_offset: 5.5 }
      const data = await apiPost("/compute/free-preview", payload)
      if (data.success) setResult(data.data)
      else setError("Could not compute chart. Check your inputs.")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Engine unavailable. Please ensure the server is running.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <ErrorBoundary>
    <main className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/muhurta" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors hidden sm:block">Muhurta</Link>
            <Link href="/compatibility" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors hidden sm:block">Compatibility</Link>
          </div>
        </div>
      </nav>

      <section className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10 fade-in-up">
            <span className="badge mb-4">Free Tool</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 font-[family-name:var(--font-display)]">
              Free Birth Chart
            </h1>
            <p className="text-[var(--foreground-muted)] max-w-lg mx-auto">
              Enter your birth details to get an instant cosmic preview — Sun sign, Moon sign, 
              Ascendant, and Nakshatra. No account needed.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5 fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div>
              <label htmlFor="dob" className="label">Date of Birth</label>
              <input id="dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} required className="input-field" aria-label="Date of birth" />
            </div>
            <div>
              <label htmlFor="time" className="label">Time of Birth</label>
              <input id="time" type="time" value={hours} onChange={(e) => setHours(e.target.value)} required className="input-field" aria-label="Time of birth" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="lat" className="label">Latitude</label>
                <input id="lat" type="number" step="0.01" value={lat} onChange={(e) => setLat(e.target.value)} placeholder="e.g. 28.61" className="input-field" aria-label="Latitude of birth place" />
              </div>
              <div>
                <label htmlFor="lng" className="label">Longitude</label>
                <input id="lng" type="number" step="0.01" value={lng} onChange={(e) => setLng(e.target.value)} placeholder="e.g. 77.21" className="input-field" aria-label="Longitude of birth place" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full text-base !py-3.5 disabled:opacity-50" aria-label={loading ? "Computing your birth chart" : "Get my free birth chart preview"}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Computing...
                </span>
              ) : "Get My Free Preview"}
            </button>
          </form>

          {error && (
            <div className="mt-6 p-4 rounded-xl bg-[var(--danger)]/10 border border-[var(--danger)]/30 text-[var(--danger)] text-sm fade-in" role="alert">
              {error}
            </div>
          )}

          {loading && !result && (
            <div className="mt-8 card p-8 space-y-4 fade-in" aria-hidden="true">
              <div className="skeleton h-6 w-48 mx-auto" />
              <div className="grid grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="skeleton h-3 w-16" />
                    <div className="skeleton h-5 w-24" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {result && (
            <div className="mt-8 space-y-6 fade-in-up">
              <div className="card p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center font-[family-name:var(--font-display)]">
                  Your Cosmic Preview
                </h2>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {[
                    { label: "Sun Sign", value: result.sun_sign },
                    { label: "Moon Sign", value: result.moon_sign },
                    { label: "Ascendant", value: result.ascendant_sign },
                    { label: "Nakshatra", value: result.moon_nakshatra },
                  ].map((item) => (
                    <div key={item.label} className="p-4 rounded-xl bg-[var(--background-alt)]">
                      <p className="text-xs text-[var(--foreground-muted)] uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-lg font-bold gradient-text">{item.value}</p>
                    </div>
                  ))}
                  <div className="col-span-2 p-4 rounded-xl bg-[var(--background-alt)]">
                    <p className="text-xs text-[var(--foreground-muted)] uppercase tracking-wider mb-1">Nakshatra Lord</p>
                    <p className="text-lg font-bold gradient-text">{result.moon_nakshatra_lord}</p>
                  </div>
                </div>
              </div>

              <div className="card p-6 sm:p-8 text-center">
                <p className="text-sm text-[var(--foreground-muted)] mb-4">
                  Get your complete birth chart with all 9 planets, 12 houses, and Dasha timeline
                </p>
                <Link
                  href={`/buy-report?dob=${encodeURIComponent(dob)}&hours=${encodeURIComponent(hours)}&lat=${encodeURIComponent(lat || "28.61")}&lng=${encodeURIComponent(lng || "77.21")}`}
                  className="btn-primary text-base"
                  aria-label="Unlock full birth chart report for ₹99"
                >
                  Unlock Full Report → ₹99
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
    </ErrorBoundary>
  )
}
