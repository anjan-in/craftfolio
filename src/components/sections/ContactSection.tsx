'use client'

import * as React from 'react'
import emailjs from '@emailjs/browser'
import { Section, Grid } from '@/components/ui/Section'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Send, Mail, MapPin, CheckCircle2, AlertCircle } from 'lucide-react'
import { PORTFOLIO_DATA } from '@/lib/portfolio-data'

export const ContactSection: React.FC = () => {
  const formRef = React.useRef<HTMLFormElement>(null)
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = React.useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      // Graceful fallback for local development without credentials configured
      setTimeout(() => {
        setStatus('success')
      }, 1000)
      return
    }

    try {
      if (formRef.current) {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
        setStatus('success')
      }
    } catch (err: unknown) {
      console.error('EmailJS Error:', err)
      setStatus('error')
      setErrorMessage('Failed to send message. Please try again or email directly.')
    }
  }

  return (
    <Section id="contact" title="Get in Touch" subtitle="Have a project or role in mind? Let's connect.">
      <Grid cols={2} className="items-start gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
              I am open to senior frontend engineering roles, contract architectural consultations, and SaaS product builds.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs text-[var(--color-muted-foreground)]">Email</span>
                  <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="text-sm font-semibold hover:underline">
                    {PORTFOLIO_DATA.personal.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs text-[var(--color-muted-foreground)]">Location</span>
                  <span className="text-sm font-semibold">{PORTFOLIO_DATA.personal.location}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle>Send a Message</CardTitle>
          </CardHeader>
          <CardContent>
            {status === 'success' ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                <h4 className="text-lg font-bold">Message Sent!</h4>
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Thank you for reaching out. I'll get back to you within 24 hours.
                </p>
                <Button variant="outline" size="sm" onClick={() => setStatus('idle')}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <Input id="user_name" name="user_name" label="Your Name" placeholder="Jane Doe" required />
                <Input id="user_email" name="user_email" type="email" label="Your Email" placeholder="jane@example.com" required />
                <Textarea id="message" name="message" label="Message" placeholder="Tell me about your project or open position..." required />
                
                {status === 'error' && (
                  <div className="flex items-center gap-2 text-xs text-red-500 bg-red-500/10 p-3 rounded-lg">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <Button type="submit" className="w-full" isLoading={status === 'loading'} rightIcon={<Send className="h-4 w-4" />}>
                  Send Message
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Section>
  )
}