'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons'
import { PORTFOLIO_DATA } from '@/lib/portfolio-data'
import { fadeIn, staggerContainer } from '@/lib/animations'

export const HeroSection: React.FC = () => {
  const { personal } = PORTFOLIO_DATA

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="max-w-3xl space-y-6"
      >
        {/* Availability Badge */}
        <motion.div variants={fadeIn('up')} className="inline-block">
          <Badge variant="accent" className="px-3 py-1 text-sm gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Senior Frontend Roles
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeIn('up')}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight"
        >
          Building Modern <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-[var(--color-foreground)] via-[var(--color-accent)] to-purple-400 bg-clip-text text-transparent">
            SaaS User Interfaces
          </span>
        </motion.h1>

        {/* Bio */}
        <motion.p
          variants={fadeIn('up')}
          className="text-lg sm:text-xl text-[var(--color-muted-foreground)] leading-relaxed max-w-2xl mx-auto"
        >
          I'm <span className="font-semibold text-[var(--color-foreground)]">{personal.name}</span>, a {personal.title} with {personal.experienceYears} years of experience designing and scaling production applications in React, Angular, and TypeScript.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={fadeIn('up')} className="flex flex-wrap justify-center gap-4 pt-4">
          <a href="#projects">
            <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
              View Case Studies
            </Button>
          </a>
          <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="outline" leftIcon={<Download className="h-4 w-4" />}>
              Download Resume
            </Button>
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div variants={fadeIn('up')} className="flex justify-center items-center gap-4 pt-6 text-[var(--color-muted-foreground)]">
          <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-[var(--color-foreground)] transition-colors" aria-label="GitHub Profile">
            <GithubIcon className="h-5 w-5" />
          </a>
          <a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-[var(--color-foreground)] transition-colors" aria-label="LinkedIn Profile">
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a href={`mailto:${personal.email}`} className="p-2 hover:text-[var(--color-foreground)] transition-colors" aria-label="Send Email">
            <Mail className="h-5 w-5" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}