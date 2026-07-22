'use client'

import * as React from 'react'
import { Section, Grid } from '@/components/ui/Section'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { PORTFOLIO_DATA } from '@/lib/portfolio-data'

export const SkillsSection: React.FC = () => {
  return (
    <Section id="skills" title="Technical Skills" subtitle="Core technologies and frameworks">
      <Grid cols={3}>
        {PORTFOLIO_DATA.skills.map((category) => (
          <Card key={category.title} hoverEffect>
            <CardHeader>
              <CardTitle className="text-lg">{category.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill.name} variant="accent" className="py-1 px-3">
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </Grid>
    </Section>
  )
}