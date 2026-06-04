"use client"

import { useState } from "react"
import Link from "next/link"
import Logo from "@/components/Logo"
import ErrorBoundary from "@/components/ErrorBoundary"
import { apiPost } from "@/lib/api"

interface CategoryResult {
  max: number
  obtained: number
  meaning: string
}

interface CompatibilityData {
  male: { sun_sign: string; moon_sign: string; moon_nakshatra: string; ascendant: string }
  female: { sun_sign: string; moon_sign: string; moon_nakshatra: string; ascendant: string }
  compatibility: {
    total_points: number
    max_points: number
    categories: Record<string, CategoryResult>
    verdict: string
  }
}

const CAT_ORDER = ["Varna", "Vashya", "Tara", "Yoni", "Graha Maitri", "Gana", "Bhakoota", "Nadi"]
const CAT_COLORS = ["from-violet-500", "from-blue-500", "from-cyan-500", "from-emerald-500", "from-yellow-500", "from-orange-500", "from-rose-500", "from-pink-500"]

export default function CompatibilityForm() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CompatibilityData | null>(null)
  const [error, setError] = useState("")

  const [mDob, setMDob] = useState("")
  const [mTime, setMTime] = useState("12:00")
  const [mLat, setMLat] = useState("")
  const [mLng, setMLng] = useState("")
  const [fDob, setFDob] = useState("")
  const [fTime, setFTime] = useState("12:00")
  const [fLat, setFLat] = useState("")
  const [fLng, setFLng] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setResult(null)
    const [mh, mm] = mTime.split(":").map(Number)
    const [fh, fm] = fTime.split(":").map(Number)
    try {
      const data = await apiPost("/compute/compatibility", {
        male_dob: mDob, male_hours: mh + mm / 60, male_lat: parseFloat(mLat) || 28.61, male_lng: parseFloat(mLng) || 77.21, male_tz: 5.5,
        female_dob: fDob, female_hours: fh + fm / 60, female_lat: parseFloat(fLat) || 18.52, female_lng: parseFloat(fLng) || 73.86, female_tz: 5.5,
      })
      if (data.success) setResult(data.data)
      else setError("Could not compute. Check inputs.")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Engine unavailable.")
    } finally {
      setLoading(false)
    }
  }

  function getScoreColor(obtained: number, max: number) {
    const pct = max > 0 ? (obtained / max) * 100 : 0
    if (pct >= 80) return "text-[var(--success)]"
    if (pct >= 50) return "text-[var(--warning)]"
    return "text-[var(--danger)]"
  }

  function getVerdictColor(verdict: string) {
    if (verdict.includes("Excellent")) return "text-[var(--success)]"
    if (verdict.includes("Good")) return "text-[var(--accent)]"
    if (verdict.includes("Average")) return "text-[var(--warning)]"
    return "text-[var(--danger)]"
  }

  return (
    <ErrorBoundary>
    <main className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo size="md" />
          <Link href="/free-chart" className="btn-primary text-sm !py-2 !px-5">Free Chart</Link>
        </div>
      </nav>

      <section className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 fade-in-up">
            <span className="badge mb-4">Vedic Compatibility</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 font-[family-name:var(--font-display)]">
              Kundli Compatibility
            </h1>
            <p className="text-[var(--foreground-muted)] max-w-xl mx-auto">
              Ashtakoota Guna Milaan — match two birth charts across 8 categories using the traditional 36-point Vedic compatibility system.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="card p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-8 rounded-full bg-[var(--accent)]/10 flex items-center justify-center text-sm font-bold text-[var(--accent)]">1</span>
                <h2 className="text-lg font-bold">Person 1</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="m-dob">Date of Birth</label><input id="m-dob" type="date" value={mDob} onChange={(e) => setMDob(e.target.value)} required className="input-field" aria-label="Person 1 date of birth" /></div>
                <div><label className="label" htmlFor="m-time">Time</label><input id="m-time" type="time" value={mTime} onChange={(e) => setMTime(e.target.value)} required className="input-field" aria-label="Person 1 time of birth" /></div>
                <div><label className="label" htmlFor="m-lat">Latitude</label><input id="m-lat" type="number" step="0.01" value={mLat} onChange={(e) => setMLat(e.target.value)} placeholder="e.g. 28.61" className="input-field" aria-label="Person 1 latitude" /></div>
                <div><label className="label" htmlFor="m-lng">Longitude</label><input id="m-lng" type="number" step="0.01" value={mLng} onChange={(e) => setMLng(e.target.value)} placeholder="e.g. 77.21" className="input-field" aria-label="Person 1 longitude" /></div>
              </div>
            </div>

            <div className="card p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-8 rounded-full bg-[var(--accent)]/10 flex items-center justify-center text-sm font-bold text-[var(--accent)]">2</span>
                <h2 className="text-lg font-bold">Person 2</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="f-dob">Date of Birth</label><input id="f-dob" type="date" value={fDob} onChange={(e) => setFDob(e.target.value)} required className="input-field" aria-label="Person 2 date of birth" /></div>
                <div><label className="label" htmlFor="f-time">Time</label><input id="f-time" type="time" value={fTime} onChange={(e) => setFTime(e.target.value)} required className="input-field" aria-label="Person 2 time of birth" /></div>
                <div><label className="label" htmlFor="f-lat">Latitude</label><input id="f-lat" type="number" step="0.01" value={fLat} onChange={(e) => setFLat(e.target.value)} placeholder="e.g. 18.52" className="input-field" aria-label="Person 2 latitude" /></div>
                <div><label className="label" htmlFor="f-lng">Longitude</label><input id="f-lng" type="number" step="0.01" value={fLng} onChange={(e) => setFLng(e.target.value)} placeholder="e.g. 73.86" className="input-field" aria-label="Person 2 longitude" /></div>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full text-base !py-3.5" aria-label={loading ? "Computing compatibility" : "Check Kundli compatibility"}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Computing Compatibility...
                </span>
              ) : "Check Compatibility"}
            </button>
          </form>

          {error && (
            <div className="mt-6 p-4 rounded-xl bg-[var(--danger)]/10 border border-[var(--danger)]/30 text-[var(--danger)] text-sm fade-in" role="alert">{error}</div>
          )}

          {loading && !result && (
            <div className="mt-8 card p-8 space-y-4 fade-in" aria-hidden="true">
              <div className="skeleton h-16 w-32 mx-auto rounded-full" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}
              </div>
            </div>
          )}

          {result && (
            <div className="mt-8 space-y-6 fade-in-up">
              <div className="gradient-border p-6 sm:p-8 text-center">
                <p className="text-sm text-[var(--foreground-muted)] uppercase tracking-wider mb-2">Total Guna Score</p>
                <p className="text-5xl sm:text-6xl font-bold gradient-text mb-2">
                  {result.compatibility.total_points}<span className="text-2xl text-[var(--foreground-muted)]">/{result.compatibility.max_points}</span>
                </p>
                <p className={`text-lg font-semibold ${getVerdictColor(result.compatibility.verdict)}`}>
                  {result.compatibility.verdict}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {CAT_ORDER.map((cat, i) => {
                  const c = result.compatibility.categories[cat]
                  const pct = c.max > 0 ? (c.obtained / c.max) * 100 : 0
                  return (
                    <div key={cat} className="card p-5">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-bold text-sm">{cat}</h3>
                        <span className={`text-sm font-bold ${getScoreColor(c.obtained, c.max)}`}>
                          {c.obtained}/{c.max}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[var(--background-alt)] mb-2 overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${CAT_COLORS[i]} to-transparent transition-all duration-1000`}
                          style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-xs text-[var(--foreground-muted)]">{c.meaning}</p>
                    </div>
                  )
                })}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Person 1", data: result.male },
                  { title: "Person 2", data: result.female },
                ].map((p) => (
                  <div key={p.title} className="card p-5">
                    <h3 className="text-sm font-bold text-[var(--accent)] mb-3">{p.title}</h3>
                    <div className="space-y-2 text-sm">
                      {[
                        { label: "Sun", value: p.data.sun_sign },
                        { label: "Moon", value: p.data.moon_sign },
                        { label: "Nakshatra", value: p.data.moon_nakshatra },
                        { label: "Ascendant", value: p.data.ascendant },
                      ].map((item) => (
                        <div key={item.label} className="flex justify-between">
                          <span className="text-[var(--foreground-muted)]">{item.label}</span>
                          <span className="font-semibold">{item.value}</span>
                        </div>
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
