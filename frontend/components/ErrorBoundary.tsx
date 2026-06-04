"use client"

import { Component, type ReactNode } from "react"
import Link from "next/link"

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center px-6">
          <div className="card p-8 text-center max-w-md">
            <span className="text-4xl mb-4 block">⚠</span>
            <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
            <p className="text-sm text-[var(--foreground-muted)] mb-6">
              {this.state.error?.message || "An unexpected error occurred"}
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => { this.setState({ hasError: false, error: null }); window.location.reload() }}
                className="btn-primary text-sm"
              >
                Reload
              </button>
              <Link href="/" className="btn-secondary text-sm">Home</Link>
            </div>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}
