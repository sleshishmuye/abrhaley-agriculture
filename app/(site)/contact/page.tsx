import type { Metadata } from "next"
import { ArrowRight, MapPin, Mail, Phone, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Abrhaley Yideg Agricultural Development for sales, partnerships, and inquiries.",
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-sidebar text-sidebar-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <span className="text-sm font-semibold uppercase tracking-wide text-sidebar-primary">
            Contact us
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold text-balance md:text-5xl">
            We&apos;re here to help your business grow.
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-sidebar-foreground/80">
            Reach out for inquiries about our crops, export opportunities, partnership requests, or general questions. Our team is ready to support buyers, traders, and community partners across Ethiopia and international markets.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.95fr]">
          <div className="space-y-8">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                    Head office
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-bold text-foreground">
                    {siteConfig.headOffice}
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-2 text-sm font-medium text-secondary-foreground">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.address}
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-semibold text-foreground">Email</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Send us your message and we&apos;ll respond as soon as possible.
                </p>
                <a href={`mailto:${siteConfig.email}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                  {siteConfig.email}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-semibold text-foreground">Phone</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Call us for urgent inquiries or to discuss orders directly.
                </p>
                <a href={`tel:${siteConfig.phone}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                  {siteConfig.phone}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-semibold text-foreground">Message</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Prefer to submit a message online? Use the form to connect with our team.
                </p>
                <p className="mt-4 text-sm font-medium text-muted-foreground">Typical reply within 1-2 business days.</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">Send a message</p>
                <p className="text-sm text-muted-foreground">We’ll route your request to the right internal team.</p>
              </div>
            </div>

            <form className="mt-8 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-foreground">
                  Name
                  <input
                    type="text"
                    placeholder="Your name"
                    className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="block text-sm font-medium text-foreground">
                  Email
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-foreground">
                Company / Organization
                <input
                  type="text"
                  placeholder="Company name"
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              <label className="block text-sm font-medium text-foreground">
                Message
                <textarea
                  rows={6}
                  placeholder="Tell us what you need..."
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">We respect your privacy and will only use this information to respond.</p>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Send inquiry
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
