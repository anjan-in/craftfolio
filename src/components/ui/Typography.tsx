import * as React from 'react'
import { cn } from '@/lib/utils'

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'small' | 'lead' | 'code'
  as?: React.ElementType
}

const variantStyles: Record<NonNullable<TypographyProps['variant']>, string> = {
  h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl',
  h2: 'scroll-m-20 text-2xl font-semibold tracking-tight transition-colors sm:text-3xl',
  h3: 'scroll-m-20 text-xl font-semibold tracking-tight sm:text-2xl',
  h4: 'scroll-m-20 text-lg font-semibold tracking-tight',
  lead: 'text-xl text-[var(--color-muted-foreground)]',
  body: 'text-base leading-7 text-[var(--color-foreground)]',
  small: 'text-sm font-medium leading-none text-[var(--color-muted-foreground)]',
  code: 'font-mono text-sm font-semibold bg-[var(--color-muted)] px-1.5 py-0.5 rounded-md text-[var(--color-accent)]',
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  as,
  className,
  children,
  ...props
}) => {
  // Safe element resolution: heading tags map to themselves; all other variants default to 'p' or 'span'
  const Component: React.ElementType = as || (
    variant === 'h1' || variant === 'h2' || variant === 'h3' || variant === 'h4'
      ? variant
      : variant === 'code'
      ? 'code'
      : 'p'
  )

  return (
    <Component
      className={cn(variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Component>
  )
}