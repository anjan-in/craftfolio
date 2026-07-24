import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { ThemeProvider } from '@/components/common/ThemeProvider'
import { PORTFOLIO_DATA } from '@/lib/portfolio-data'
import '@/styles/globals.css'

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alexrivera.dev'

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PORTFOLIO_DATA.personal.name} | ${PORTFOLIO_DATA.personal.title}`,
    template: `%s | ${PORTFOLIO_DATA.personal.name}`,
  },
  description: PORTFOLIO_DATA.personal.bio,
  keywords: [
    'Senior Frontend Engineer',
    'UI/UX Architect',
    'React Developer',
    'Angular Specialist',
    'TypeScript Engineer',
    'Next.js Portfolio',
    'SaaS Product Architecture',
  ],
  authors: [{ name: PORTFOLIO_DATA.personal.name, url: siteUrl }],
  creator: PORTFOLIO_DATA.personal.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: `${PORTFOLIO_DATA.personal.name} | ${PORTFOLIO_DATA.personal.title}`,
    description: PORTFOLIO_DATA.personal.bio,
    siteName: `${PORTFOLIO_DATA.personal.name} Portfolio`,
    images: [{ url: '/api/og', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PORTFOLIO_DATA.personal.name} | ${PORTFOLIO_DATA.personal.title}`,
    description: PORTFOLIO_DATA.personal.bio,
    images: ['/api/og'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--color-accent)] text-white rounded-lg font-medium shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <div className="relative min-h-screen w-full overflow-x-hidden">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(var(--accent),0.05),transparent_50%)]" />
            {children}
          </div>
        </ThemeProvider>
        {/* Vercel Telemetry */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}