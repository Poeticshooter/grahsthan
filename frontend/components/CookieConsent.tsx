"use client"

import { useState, useEffect } from "react"

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem("grahsthan_cookie_consent")
    if (!consent) setVisible(true)
  }, [])

  function accept() {
    localStorage.setItem("grahsthan_cookie_consent", "accepted")
    setVisible(false)
  }

  function reject() {
    localStorage.setItem("grahsthan_cookie_consent", "rejected")
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[200] p-4">
      <div className="max-w-2xl mx-auto card p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-lg">
        <p className="text-sm text-[var(--foreground-muted)] flex-1">
          We use essential cookies and optional analytics cookies to improve your experience.
          See our{" "}
          <a href="/privacy" className="text-[var(--accent)] hover:underline">Privacy Policy</a>.
        </p>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button onClick={reject} className="btn-secondary text-xs !py-2 !px-4">Reject</button>
          <button onClick={accept} className="btn-primary text-xs !py-2 !px-4">Accept</button>
        </div>
      </div>
    </div>
  )
}
