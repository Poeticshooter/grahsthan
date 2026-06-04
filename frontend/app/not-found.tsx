import Link from "next/link"
import Logo from "@/components/Logo"

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md mx-auto text-center">
        <span className="text-7xl block mb-6 opacity-30">✦</span>
        <h1 className="text-6xl font-bold gradient-text mb-4 font-[family-name:var(--font-display)]">404</h1>
        <p className="text-lg text-[var(--foreground-muted)] mb-2">This page is lost in the cosmos</p>
        <p className="text-sm text-[var(--foreground-muted)] mb-8">
          The chart you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on course.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-primary text-sm">Back to Home</Link>
          <Link href="/free-chart" className="btn-secondary text-sm">Get Free Chart</Link>
        </div>
      </div>
    </main>
  )
}
