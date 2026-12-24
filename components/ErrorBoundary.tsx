'use client'
import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack)
    // TODO: Send to error tracking service (Sentry, etc.)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback

      return (
        <div className="wrap section" role="alert">
          <h2 className="t-h2">This page did not load.</h2>
          <p className="mt-6 max-w-md">Refresh to try again. If it keeps happening, please call or email us.</p>
          <button type="button" className="btn mt-10" onClick={() => window.location.reload()}>Refresh the page</button>
        </div>
      )
    }

    return this.props.children
  }
}
