'use client'

import * as React from 'react'
import { Section, Grid } from '@/components/ui/Section'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/components/ui/Icons'
import { PORTFOLIO_DATA, Project } from '@/lib/portfolio-data'

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null)

  return (
    <Section id="projects" title="Featured Projects" subtitle="Case studies and software architectures">
      <Grid cols={3}>
        {PORTFOLIO_DATA.projects.map((project) => (
          <Card key={project.id} hoverEffect className="flex flex-col justify-between">
            <div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant={project.featured ? 'accent' : 'outline'}>
                    {project.featured ? 'Featured SaaS' : 'Open Source'}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs font-mono text-[var(--color-accent)] bg-[var(--color-accent)]/10 p-2 rounded-lg">
                  ⚡ {project.impact}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="default" className="text-[11px]">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </div>
            <CardFooter className="gap-2 justify-between">
              <Button size="sm" variant="outline" onClick={() => setSelectedProject(project)}>
                Case Study
              </Button>
              <div className="flex gap-2">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository">
                  <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
                    <GithubIcon className="h-4 w-4" />
                  </Button>
                </a>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                  <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </CardFooter>
          </Card>
        ))}
      </Grid>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.title}
        >
          <div className="space-y-4">
            <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
              {selectedProject.longDescription}
            </p>
            <div className="p-3 bg-[var(--color-muted)] rounded-lg text-sm">
              <span className="font-bold text-[var(--color-foreground)]">Key Metric: </span>
              {selectedProject.impact}
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {selectedProject.tags.map((tag) => (
                <Badge key={tag} variant="accent">{tag}</Badge>
              ))}
            </div>
            <div className="flex gap-3 pt-4 border-t border-[var(--color-border)]">
              <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button className="w-full" rightIcon={<ExternalLink className="h-4 w-4" />}>
                  Live Application
                </Button>
              </a>
            </div>
          </div>
        </Modal>
      )}
    </Section>
  )
}