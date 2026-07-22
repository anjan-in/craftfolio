import { Navbar } from '@/components/common/Navbar'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { Footer } from '@/components/common/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

// 'use client'

// import * as React from 'react'
// import { Section, Grid } from '@/components/ui/Section'
// import { Button } from '@/components/ui/Button'
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
// import { Badge } from '@/components/ui/Badge'
// import { Input } from '@/components/ui/Input'
// import { Timeline } from '@/components/ui/Timeline'
// import { Modal } from '@/components/ui/Modal'
// import { ArrowRight, Code } from 'lucide-react'

// export default function Home() {
//   const [isModalOpen, setIsModalOpen] = React.useState(false)

//   const sampleTimeline = [
//     {
//       id: '1',
//       title: 'Senior Frontend Engineer',
//       subtitle: 'TechCorp SaaS',
//       period: '2022 — Present',
//       description: 'Architected scalable design systems using React, TypeScript, and Tailwind CSS.',
//       technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Redux'],
//     },
//   ]

//   return (
//     <Section title="Design System Showcase" subtitle="Phase 2 Component Library Verification">
//       <div className="space-y-12">
//         {/* Buttons & Badges */}
//         <div className="space-y-4">
//           <h3 className="text-xl font-bold">Buttons & Badges</h3>
//           <div className="flex flex-wrap gap-4 items-center">
//             <Button leftIcon={<Code className="h-4 w-4" />}>Primary Action</Button>
//             <Button variant="secondary">Secondary</Button>
//             <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>Outline</Button>
//             <Button variant="ghost">Ghost</Button>
//             <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
//           </div>
//           <div className="flex gap-2">
//             <Badge variant="accent">React</Badge>
//             <Badge variant="default">Angular</Badge>
//             <Badge variant="outline">TypeScript</Badge>
//             <Badge variant="success">Active</Badge>
//           </div>
//         </div>

//         {/* Inputs & Grid Cards */}
//         <Grid cols={2}>
//           <Card hoverEffect>
//             <CardHeader>
//               <CardTitle>Interactive Card</CardTitle>
//               <CardDescription>Hover over this card to see the smooth transform effect.</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Input label="Sample Field" placeholder="Type something..." />
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle>Career Timeline Primitive</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <Timeline items={sampleTimeline} />
//             </CardContent>
//           </Card>
//         </Grid>
//       </div>

//       <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Component Modal">
//         <p className="text-sm text-[var(--color-muted-foreground)]">
//           This accessible modal layer supports backdrop blur, smooth entry/exit transitions, and keyboard focus control.
//         </p>
//       </Modal>
//     </Section>
//   )
// }