import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/common/ThemeProvider'
import '@/styles/globals.css'

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Lead UI/UX Architect & Frontend Engineer',
  description: 'Premium software portfolio showcasing scalable engineering frameworks and highly optimized SaaS user interfaces.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <ThemeProvider>
          <div className="relative min-h-screen w-full overflow-x-hidden">
            {/* Background Mesh Overlay */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(var(--accent),0.05),transparent_50%)]" />
            <main>{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}