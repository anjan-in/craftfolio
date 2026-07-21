'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface TimelineItem {
  id: string
  title: string
  subtitle: string
  period: string
  description: string
  technologies?: string[]
}

export interface TimelineProps {
  items: TimelineItem[]
  className?: string
}

export const Timeline: React.FC<TimelineProps> = ({ items, className }) => {
  return (
    <div className={cn('relative border-l border-[var(--color-border)] ml-3 pl-6 space-y-10', className)}>
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          {/* Dot marker */}
          <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-background)] bg-[var(--color-accent)] ring-4 ring-[var(--color-background)] transition-transform duration-200 group-hover:scale-125" />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
            <h4 className="text-lg font-bold text-[var(--color-foreground)]">{item.title}</h4>
            <span className="text-xs font-mono text-[var(--color-muted-foreground)] sm:text-right">
              {item.period}
            </span>
          </div>

          <p className="text-sm font-medium text-[var(--color-accent)] mb-2">{item.subtitle}</p>
          <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed mb-3">
            {item.description}
          </p>

          {item.technologies && item.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--color-muted)] text-[var(--color-foreground)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  )
}