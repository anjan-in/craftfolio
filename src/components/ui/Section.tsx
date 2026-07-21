import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string
  title?: string
  subtitle?: string
  centered?: boolean
}

export const Section: React.FC<SectionProps> = ({
  id,
  title,
  subtitle,
  centered = false,
  className,
  children,
  ...props
}) => {
  return (
    <section
      id={id}
      className={cn('py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto', className)}
      {...props}
    >
      {(title || subtitle) && (
        <div className={cn('mb-12 sm:mb-16 space-y-3', centered && 'text-center')}>
          {title && (
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--color-foreground)]">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="max-w-2xl text-lg text-[var(--color-muted-foreground)]">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  )
}

export const Grid = ({
  cols = 3,
  className,
  children,
}: {
  cols?: 1 | 2 | 3 | 4
  className?: string
  children: React.ReactNode
}) => {
  const colStyles = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }

  return <div className={cn('grid gap-6', colStyles[cols], className)}>{children}</div>
}