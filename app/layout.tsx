import type { Metadata, Viewport } from 'next'
import { Schibsted_Grotesk } from 'next/font/google'
import './globals.css'
import ClientProviders from '@/components/ClientProviders'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import { COMPANY_NAME, SITE_URL } from '@/lib/constants'

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

const title = 'Upendra Publicity – Maharashtra\'s Premier Outdoor Advertising Agency'
const description = 'From Chhatrapati Sambhajinagar to every corner of Maharashtra. 60+ years of outdoor advertising excellence — hoardings, railway ads, mall ads, highway & airport advertising.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${COMPANY_NAME}` },
  description,
  icons: { icon: '/logo.png' },
  openGraph: { title, description, siteName: COMPANY_NAME, locale: 'en_IN', type: 'website', images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: '#F5F4EF' }

// Hides animated elements before first paint, but only if motion is welcome.
// If the scripts never start, the class is removed and everything shows.
const motionGate = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('motion');setTimeout(function(){window.__motionReady||d.classList.remove('motion')},5000)}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>
        <ClientProviders footer={<Footer />} whatsapp={<WhatsAppFloat />}>{children}</ClientProviders>
      </body>
    </html>
  )
}
