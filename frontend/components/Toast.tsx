"use client"

import { useState, useEffect, useCallback, createContext, useContext, type ReactNode } from "react"

interface Toast {
  id: number
  message: string
  type: "success" | "error" | "info"
}

interface ToastCtx {
  show: (message: string, type?: Toast["type"]) => void
}

const ToastContext = createContext<ToastCtx>({ show: () => {} })

export function useToast() {
  return useContext(ToastContext)
}

let nextId = 0

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const show = useCallback((message: string, type: Toast["type"] = "info") => {
    const id = nextId++
    setToasts((prev) => [...prev, { id, message, type }])
  }, [])

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div className="fixed top-20 right-4 z-[300] flex flex-col gap-2 max-w-sm">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: number) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 4000)
    return () => clearTimeout(timer)
  }, [toast.id, onDismiss])

  const colors = {
    success: "border-[var(--success)]/30 bg-[var(--success)]/10 text-[var(--success)]",
    error: "border-[var(--danger)]/30 bg-[var(--danger)]/10 text-[var(--danger)]",
    info: "border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]",
  }

  return (
    <div className={`card p-3 pr-10 relative text-sm border ${colors[toast.type]} fade-in`}>
      {toast.message}
      <button
        onClick={() => onDismiss(toast.id)}
        className="absolute top-2 right-2 text-[var(--foreground-muted)] hover:text-[var(--foreground)] text-lg leading-none"
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  )
}
