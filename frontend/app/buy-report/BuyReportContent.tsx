"use client"

import { Suspense, useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Logo from "@/components/Logo"
import ErrorBoundary from "@/components/ErrorBoundary"
import { apiPost, apiGet, apiBlob } from "@/lib/api"

interface PlanetData {
  name: string
  sign: string
  degree: number
  nakshatra: string
  nakshatra_lord: string
  pada: number
  retrograde: boolean
}

interface HouseData {
  house: number
  sign: string
  degree: number
}

interface DashaPeriod {
  planet: string
  years: number
}

interface ChartData {
  summary: {
    sun_sign: string
    moon_sign: string
    ascendant_sign: string
    moon_nakshatra: string
    moon_nakshatra_lord: string
  }
  planets: Record<string, PlanetData>
  houses: HouseData[]
  dasha: DashaPeriod[]
}

declare global {
  interface Window {
    Razorpay: any
  }
}

const PLANET_ICONS: Record<string, string> = {
  sun: "☀", moon: "☽", mars: "♂", mercury: "☿", jupiter: "♃",
  venus: "♀", saturn: "♄", rahu: "☊", ketu: "☋",
}

const PLANET_LIST = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"]

function BuyReportContent() {
  const searchParams = useSearchParams()
  const dob = searchParams.get("dob") || ""
  const hours = searchParams.get("hours") || "12:00"
  const lat = searchParams.get("lat") || "28.61"
  const lng = searchParams.get("lng") || "77.21"

  const [loading, setLoading] = useState(true)
  const [paying, setPaying] = useState(false)
  const [paid, setPaid] = useState(false)
  const [chart, setChart] = useState<ChartData | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!dob) {
      setError("Missing birth details. Please go back and enter your details on the free chart page.")
      setLoading(false)
      return
    }
    const [h, m] = hours.split(":").map(Number)
    const payload = { dob, hours: h + m / 60, lat: parseFloat(lat) || 28.61, lng: parseFloat(lng) || 77.21, tz_offset: 5.5 }
    apiPost("/compute/kundli", payload)
      .then((data) => {
        if (data.success) setChart(data.data)
        else setError("Could not compute chart.")
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [dob, hours, lat, lng])

  async function handlePayment() {
    setPaying(true)
    try {
      const config = await apiGet("/payment/config")
      const order = await apiPost("/payment/create-order", { amount: 9900 })
      if (!order.success) throw new Error("Failed to create order")
      const orderData = order.data

      if (orderData.test_mode) {
        const verify = await apiPost("/payment/verify", {
          razorpay_order_id: orderData.id,
          razorpay_payment_id: "test_payment",
          razorpay_signature: "test_sig",
        })
        if (verify.success) setPaid(true)
        return
      }

      const rzp = new window.Razorpay({
        key: config.key_id,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "GrahSthan",
        description: "Full Birth Chart Report",
        order_id: orderData.id,
        handler: async function (response: any) {
          const verify = await apiPost("/payment/verify", response)
          if (verify.success) setPaid(true)
        },
        prefill: { name: "", email: "", contact: "" },
        theme: { color: "#a78bfa" },
      })
      rzp.open()
    } catch {
      setError("Payment failed. Please try again.")
    } finally {
      setPaying(false)
    }
  }

  async function downloadPdf() {
    const [h, m] = hours.split(":").map(Number)
    const payload = { dob, hours: h + m / 60, lat: parseFloat(lat) || 28.61, lng: parseFloat(lng) || 77.21, tz_offset: 5.5 }
    try {
      const blob = await apiBlob("/compute/report-pdf", payload)
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url; a.download = "grahsthan_report.pdf"; a.click()
      URL.revokeObjectURL(url)
    } catch {}
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="skeleton h-8 w-64 mx-auto" />
          <div className="skeleton h-4 w-48 mx-auto" />
          <div className="skeleton h-64 w-80 mx-auto rounded-2xl mt-8" />
        </div>
      </main>
    )
  }

  if (error && !chart) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-6">
        <div className="card p-8 text-center max-w-md">
          <span className="text-4xl mb-4 block">🛑</span>
          <p className="text-[var(--danger)] mb-4">{error}</p>
          <Link href="/free-chart" className="btn-primary text-sm">← Back to Free Chart</Link>
        </div>
      </main>
    )
  }

  if (paid && chart) {
    return (
      <main className="min-h-screen">
        <nav className="fixed top-0 w-full z-50 glass-strong">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Logo size="md" />
            <button onClick={downloadPdf} className="btn-primary text-sm !py-2 !px-5">Download PDF</button>
          </div>
        </nav>
        <section className="pt-24 pb-16 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 fade-in-up">
              <span className="badge-success mb-4">✓ Payment Confirmed</span>
              <h1 className="text-3xl sm:text-4xl font-bold mb-3 font-[family-name:var(--font-display)]">Your Full Birth Chart</h1>
              <p className="text-[var(--foreground-muted)]">Complete Vedic astrology report</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 fade-in-up" style={{ animationDelay: "0.1s" }}>
              {PLANET_LIST.map((key) => {
                const p = chart.planets[key]
                if (!p) return null
                return (
                  <div key={p.name} className="card p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{PLANET_ICONS[key] || "✦"}</span>
                        <h3 className="font-bold">{p.name}</h3>
                      </div>
                      {p.retrograde && <span className="badge-warning text-[10px]">Rx</span>}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div><span className="text-[var(--foreground-muted)] text-xs">Sign</span><p className="font-semibold">{p.sign}</p></div>
                      <div><span className="text-[var(--foreground-muted)] text-xs">Degree</span><p className="font-semibold">{p.degree}°</p></div>
                      <div className="col-span-2">
                        <span className="text-[var(--foreground-muted)] text-xs">Nakshatra</span>
                        <p className="font-semibold">{p.nakshatra} ({p.pada})</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="card p-6 sm:p-8 mb-8 fade-in-up" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-xl font-bold mb-4 font-[family-name:var(--font-display)]">House Cusps</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {chart.houses.map((h) => (
                  <div key={h.house} className="p-3 rounded-xl bg-[var(--background-alt)] text-sm">
                    <span className="text-[var(--foreground-muted)]">House {h.house}</span>
                    <p className="font-bold">{h.sign}</p>
                  </div>
                ))}
              </div>
            </div>

            {chart.dasha && chart.dasha.length > 0 && (
              <div className="card p-6 sm:p-8 mb-8 fade-in-up" style={{ animationDelay: "0.3s" }}>
                <h2 className="text-xl font-bold mb-4 font-[family-name:var(--font-display)]">Vimshottari Dasha</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {chart.dasha.map((d, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-[var(--background-alt)] text-sm">
                      <span className="font-semibold">{d.planet}</span>
                      <span className="text-[var(--foreground-muted)]">{d.years.toFixed(1)} yrs</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="text-center space-x-4 fade-in-up" style={{ animationDelay: "0.4s" }}>
              <button onClick={downloadPdf} className="btn-primary text-base">Download PDF Report</button>
              <Link href="/" className="btn-secondary text-base">Back to Home</Link>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo size="md" />
          <Link href="/free-chart" className="btn-secondary text-sm !py-2 !px-5">← Back</Link>
        </div>
      </nav>

      <section className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10 fade-in-up">
            <span className="badge mb-4">Premium</span>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3 font-[family-name:var(--font-display)]">Unlock Your Full Report</h1>
            <p className="text-[var(--foreground-muted)]">Your complete chart is ready. Pay once, access forever.</p>
          </div>

          {chart && (
            <div className="card p-6 sm:p-8 mb-6 fade-in-up" style={{ animationDelay: "0.1s" }}>
              <h2 className="text-lg font-bold mb-4">Preview Summary</h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  { label: "Sun", value: chart.summary.sun_sign },
                  { label: "Moon", value: chart.summary.moon_sign },
                  { label: "Ascendant", value: chart.summary.ascendant_sign },
                  { label: "Nakshatra", value: chart.summary.moon_nakshatra },
                ].map((item) => (
                  <div key={item.label} className="p-3 rounded-xl bg-[var(--background-alt)]">
                    <span className="text-[var(--foreground-muted)]">{item.label}</span>
                    <p className="font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="gradient-border p-6 sm:p-8 text-center fade-in-up" style={{ animationDelay: "0.2s" }}>
            <p className="text-5xl sm:text-6xl font-bold gradient-text mb-2">₹99</p>
            <p className="text-sm text-[var(--foreground-muted)] mb-6">One-time payment. Includes PDF download.</p>
            <ul className="text-left space-y-2 mb-8 max-w-sm mx-auto text-sm">
              {[
                "9 Planet positions with signs & degrees",
                "12 House cusps with Nakshatra details",
                "Vimshottari Dasha timeline",
                "Retrograde planet indicators",
                "Downloadable PDF report",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[var(--foreground-muted)]">
                  <span className="w-4 h-4 rounded-full bg-[var(--accent)]/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-[var(--accent)] text-xs">✓</span>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <button onClick={handlePayment} disabled={paying} className="btn-primary w-full text-base !py-3.5" aria-label="Pay ₹99 to unlock full report">
              {paying ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </span>
              ) : "Pay ₹99 & Unlock Report"}
            </button>
          </div>

          {error && (
            <div className="mt-6 p-4 rounded-xl bg-[var(--danger)]/10 border border-[var(--danger)]/30 text-[var(--danger)] text-sm fade-in" role="alert">{error}</div>
          )}

          {paying && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Processing payment">
              <div className="card p-8 text-center max-w-sm mx-4">
                <span className="w-10 h-10 border-[3px] border-[var(--accent)]/30 border-t-[var(--accent)] rounded-full animate-spin block mx-auto mb-4" />
                <p className="text-lg font-semibold mb-1">Processing Payment</p>
                <p className="text-sm text-[var(--foreground-muted)]">Please wait — do not close this page.</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default function BuyReportHandler() {
  return (
    <ErrorBoundary>
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center">
        <div className="skeleton h-64 w-80 rounded-2xl" />
      </main>
    }>
      <BuyReportContent />
    </Suspense>
    </ErrorBoundary>
  )
}
