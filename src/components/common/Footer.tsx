import * as React from 'react'
import { PORTFOLIO_DATA } from '@/lib/portfolio-data'

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[var(--color-border)] py-8 mt-20 text-center text-xs text-[var(--color-muted-foreground)]">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}. All rights reserved.</p>
        <p className="font-mono">Built with Next.js 15, TypeScript & Tailwind CSS</p>
      </div>
    </footer>
  )
}