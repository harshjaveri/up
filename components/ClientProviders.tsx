'use client'
import LenisProvider from '@/components/LenisProvider'
import Navbar from '@/components/Navbar'
import ErrorBoundary from '@/components/ErrorBoundary'

/** footer and whatsapp are passed in so they stay server components */
export default function ClientProviders({ children, footer, whatsapp }: {
  children: React.ReactNode
  footer: React.ReactNode
  whatsapp: React.ReactNode
}) {
  return (
    <LenisProvider>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper">Skip to content</a>
      <Navbar />
      <div id="shell">
        <ErrorBoundary>
          <main id="content" tabIndex={-1} className="outline-none">{children}</main>
        </ErrorBoundary>
        {footer}
        {whatsapp}
      </div>
    </LenisProvider>
  )
}
