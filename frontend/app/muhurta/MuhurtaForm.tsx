"use client"

import { useState } from "react"
import Link from "next/link"
import Logo from "@/components/Logo"
import ErrorBoundary from "@/components/ErrorBoundary"
import { apiPost } from "@/lib/api"

interface MuhurtaDate {
  date: string
  weekday: string
  moon_nakshatra: string
  score: number
  max_score: number
  auspicious: boolean
  reasons: string[]
}

interface MuhurtaData {
  event_type: string
  start_date: string
  total_dates_analyzed: number
  top_dates: MuhurtaDate[]
  best_date: MuhurtaDate
}

const EVENTS = ["Wedding", "Business Launch", "Travel", "House Warming", "Naming Ceremony"]

const EVENT_ICONS: Record<string, string> = {
  "Wedding": "💍",
  "Business Launch": "🚀",
  "Travel": "✈️",
  "House Warming": "🏠",
  "Naming Ceremony": "📿",
}

export default function MuhurtaForm() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<MuhurtaData | null>(null)
  const [error, setError] = useState("")
  const [event, setEvent] = useState("Wedding")
  const [days, setDays] = useState("30")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setResult(null)
    try {
      const data = await apiPost("/compute/muhurta", { event, days: parseInt(days) })
      if (data.success) setResult(data.data)
      else setError("Could not compute Muhurta.")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Engine unavailable.")
    } finally {
      setLoading(false)
    }
  }

  function formatDate(dateStr: string) {
    const d = new Date(dateStr)
    return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
  }

  return (
    <ErrorBoundary>
    <main className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-4">
            <Link href="/compatibility" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors hidden sm:block">Compatibility</Link>
            <Link href="/free-chart" className="btn-primary text-sm !py-2 !px-5">Free Chart</Link>
          </div>
        </div>
      </nav>

      <section className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10 fade-in-up">
            <span className="badge mb-4">Electional Astrology</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 font-[family-name:var(--font-display)]">
              Muhurta Calendar
            </h1>
            <p className="text-[var(--foreground-muted)] max-w-xl mx-auto">
              Find the most auspicious dates for your important events. Based on Nakshatra positions,
              weekday strengths, and planetary conditions.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5 fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div>
              <label className="label" htmlFor="event-type">Event Type</label>
              <select id="event-type" value={event} onChange={(e) => setEvent(e.target.value)} className="input-field" aria-label="Select event type for Muhurta">
                {EVENTS.map((e) => <option key={e} value={e}>{EVENT_ICONS[e]} {e}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="look-ahead">Look Ahead Period</label>
              <input id="look-ahead" type="number" value={days} onChange={(e) => setDays(e.target.value)} min="7" max="90" className="input-field" aria-label="Number of days to analyze" />
              <p className="text-xs text-[var(--foreground-muted)] mt-1">Number of days to analyze (7–90)</p>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full text-base !py-3.5" aria-label={loading ? "Analyzing planetary positions" : "Find auspicious dates"}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing Planetary Positions...
                </span>
              ) : "Find Auspicious Dates"}
            </button>
          </form>

          {error && (
            <div className="mt-6 p-4 rounded-xl bg-[var(--danger)]/10 border border-[var(--danger)]/30 text-[var(--danger)] text-sm fade-in" role="alert">{error}</div>
          )}

          {loading && !result && (
            <div className="mt-8 card p-8 space-y-4 fade-in" aria-hidden="true">
              <div className="skeleton h-24 w-full rounded-xl" />
              {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-16 w-full rounded-xl" />)}
            </div>
          )}

          {result && (
            <div className="mt-8 space-y-6 fade-in-up">
              {result.best_date && (
                <div className="gradient-border p-6 sm:p-8 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 text-6xl opacity-10 select-none">{EVENT_ICONS[result.event_type]}</div>
                  <p className="text-sm text-[var(--foreground-muted)] uppercase tracking-wider mb-1">Best Date for {result.event_type}</p>
                  <p className="text-2xl sm:text-3xl font-bold gradient-text mb-1">{formatDate(result.best_date.date)}</p>
                  <p className="text-[var(--foreground-muted)] mb-3">{result.best_date.weekday} · {result.best_date.moon_nakshatra} Nakshatra</p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20">
                    <span className="text-2xl font-bold gradient-text">{result.best_date.score}</span>
                    <span className="text-[var(--foreground-muted)]">/ {result.best_date.max_score}</span>
                    <span className="badge-success ml-2">Best Match</span>
                  </div>
                </div>
              )}

              <p className="text-sm text-[var(--foreground-muted)] text-center">
                Analyzed {result.total_dates_analyzed} days · Found {result.top_dates.filter(d => d.auspicious).length} auspicious dates
              </p>

              <div className="space-y-3">
                {result.top_dates.map((d, i) => (
                  <div key={i} className={`card p-5 ${d.auspicious ? 'gradient-border' : ''} ${i === 0 ? 'animate-pulse-glow' : ''}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-[var(--foreground-muted)] w-6">#{i + 1}</span>
                        <div>
                          <span className="font-bold">{formatDate(d.date)}</span>
                          <span className="text-sm text-[var(--foreground-muted)] ml-2">({d.weekday})</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {d.auspicious && <span className="badge-success text-[10px]">Auspicious</span>}
                        <span className={`text-lg font-bold ${d.auspicious ? 'gradient-text' : 'text-[var(--foreground-muted)]'}`}>
                          {d.score}/{d.max_score}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-[var(--foreground-muted)] mb-2 ml-9">Nakshatra: {d.moon_nakshatra}</p>
                    <div className="flex flex-wrap gap-1.5 ml-9">
                      {d.reasons.map((r, j) => (
                        <span key={j} className="text-xs px-2 py-0.5 rounded-full bg-[var(--background-alt)] text-[var(--foreground-muted)] border border-[var(--border)]">
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
    </ErrorBoundary>
  )
}
