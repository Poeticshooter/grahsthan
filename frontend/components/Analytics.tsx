"use client"

import { useEffect } from "react"

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || ""
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com"

export default function Analytics() {
  useEffect(() => {
    if (!POSTHOG_KEY) return
    const consent = localStorage.getItem("grahsthan_cookie_consent")
    if (consent !== "accepted") return

    const script = document.createElement("script")
    script.src = `${POSTHOG_HOST}/static/array.js`
    script.async = true
    script.setAttribute("data-posthog-key", POSTHOG_KEY)
    script.setAttribute("data-posthog-host", POSTHOG_HOST)
    script.setAttribute("data-posthog-opt-out", "false")
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])

  return null
}
