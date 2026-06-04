import Link from "next/link"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  showTagline?: boolean
  link?: boolean
}

const sizes = {
  sm: { text: "text-lg", tagline: "text-[10px]", icon: 20 },
  md: { text: "text-xl", tagline: "text-xs", icon: 24 },
  lg: { text: "text-3xl", tagline: "text-sm", icon: 32 },
}

export default function Logo({ size = "md", showTagline = false, link = true }: LogoProps) {
  const s = sizes[size]
  const content = (
    <div className="flex items-center gap-2.5 group">
      <div className="relative flex-shrink-0">
        <svg width={s.icon} height={s.icon} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GrahSthan logo"><title>GrahSthan logo</title>
          <circle cx="16" cy="16" r="15" stroke="url(#logoGrad)" strokeWidth="1.5" className="animate-spin-slow" style={{ animationDuration: "20s" }}/>
          <circle cx="16" cy="16" r="4" fill="url(#logoGrad)" />
          <circle cx="16" cy="5" r="2.5" fill="#a78bfa" />
          <circle cx="27" cy="16" r="2" fill="#6366f1" opacity="0.7" />
          <circle cx="8" cy="24" r="1.5" fill="#c4b5fd" opacity="0.5" />
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
              <stop stopColor="#a78bfa" />
              <stop offset="1" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)] to-[#6366f1] opacity-20 blur-lg rounded-full" />
      </div>
      <div className="flex flex-col">
        <span className={`${s.text} font-bold tracking-tight leading-none`}>
          <span className="gradient-text">Grah</span>
          <span className="text-[var(--foreground)]">Sthan</span>
        </span>
        {showTagline && (
          <span className={`${s.tagline} text-[var(--foreground-muted)] tracking-wider uppercase font-medium`}>
            Vedic Astrology
          </span>
        )}
      </div>
    </div>
  )

  if (link) {
    return <Link href="/" className="hover:opacity-90 transition-opacity">{content}</Link>
  }
  return content
}
