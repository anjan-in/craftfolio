'use client'

import * as React from 'react'
import { Section, Grid } from '@/components/ui/Section'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Timeline } from '@/components/ui/Timeline'
import { PORTFOLIO_DATA } from '@/lib/portfolio-data'

export const AboutSection: React.FC = () => {
  const { personal, experiences } = PORTFOLIO_DATA

  const timelineItems = experiences.map((exp) => ({
    id: exp.id,
    title: exp.role,
    subtitle: `${exp.company} • ${exp.location}`,
    period: exp.period,
    description: exp.description.join(' '),
    technologies: exp.technologies,
  }))

  return (
    <Section id="about" title="About & Work History" subtitle="4+ years of building web products">
      <Grid cols={2} className="items-start gap-8">
        {/* Personal Bio Card */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Professional Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--color-muted-foreground)]">
            <p>{personal.bio}</p>
            <p>
              My engineering philosophy centers around core web performance, component modularity, and tight UI/UX execution. I work closely with design teams to turn complex product requirements into fast, accessible codebases.
            </p>
            <div className="pt-4 border-t border-[var(--color-border)] grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="block text-[var(--color-muted-foreground)]">Location</span>
                <span className="font-semibold text-[var(--color-foreground)]">{personal.location}</span>
              </div>
              <div>
                <span className="block text-[var(--color-muted-foreground)]">Experience</span>
                <span className="font-semibold text-[var(--color-foreground)]">{personal.experienceYears} Years</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Experience Timeline */}
        <Card id="experience">
          <CardHeader>
            <CardTitle>Work Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <Timeline items={timelineItems} />
          </CardContent>
        </Card>
      </Grid>
    </Section>
  )
}