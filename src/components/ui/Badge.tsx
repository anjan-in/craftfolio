import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'outline' | 'success'
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'default',
  children,
  ...props
}) => {
  const variantStyles = {
    default: 'bg-[var(--color-muted)] text-[var(--color-foreground)] border-transparent',
    accent: 'bg-[var(--color-accent)]/10 text-[var(--color-accent)] border-[var(--color-accent)]/20',
    outline: 'bg-transparent text-[var(--color-foreground)] border-[var(--color-border)]',
    success: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}