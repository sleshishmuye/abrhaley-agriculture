import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Target, Eye, Leaf, MapPin, Award, HeartHandshake, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Abrhaley Yideg Agricultural Development — our history, mission, values, and the farms across Humera and Gambela that power our work.",
}

export default function AboutPage() {
  const values = [
    { icon: Leaf, title: "Sustainability", text: "Farming practices that protect soil, water, and future harvests." },
    { icon: Award, title: "Quality", text: "Export-grade standards applied from field to shipment." },
    { icon: HeartHandshake, title: "Community", text: "Fair work and shared prosperity for the regions we operate in." },
  ]

  return (
    <>
      {/* Page header */}
      <section className="bg-sidebar text-sidebar-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <span className="text-sm font-semibold uppercase tracking-wide text-sidebar-primary">
            About us
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold text-balance md:text-5xl">
            Growing Ethiopia&apos;s agricultural future
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-sidebar-foreground/80">
            {siteConfig.name} ({siteConfig.nameAm}) is an integrated agricultural
            enterprise established in {siteConfig.established}, headquartered in{" "}
            {siteConfig.headOffice}.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/farmers-field.png"
              alt="Workers harvesting in the fields"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground">Our story</h2>
            <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground">
              <p>
                What began as a modest farming venture has grown into one of the
                region&apos;s trusted agricultural producers. We cultivate thousands
                of hectares across the fertile lowlands of Humera and the rich soils
                of Gambela.
              </p>
              <p>
                By investing in modern irrigation, mechanization, and skilled local
                teams, we produce consistent, high-quality harvests of sesame,
                cotton, pulses, and grains — supplying both Ethiopian markets and
                international buyers.
              </p>
              <p>
                Our growth is measured not only in tonnage, but in the livelihoods
                we support and the food security we help build for our nation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2 md:px-6">
          <div className="rounded-2xl border border-border bg-card p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-primary">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-serif text-2xl font-bold text-foreground">Our mission</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To produce high-quality agricultural products through sustainable
              farming, creating employment, advancing food security, and generating
              foreign exchange for Ethiopia through exports.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-primary">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-serif text-2xl font-bold text-foreground">Our vision</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To become a leading, innovative agricultural enterprise in East
              Africa — recognized for quality, sustainability, and the positive
              impact we bring to communities and markets.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
            Our core values
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            The principles that guide every decision, from the field to the market.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-8 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Locations */}
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="font-serif text-3xl font-bold text-foreground">Where we operate</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6">
              <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-foreground">Head Office</h3>
              <p className="mt-1 text-sm text-muted-foreground">{siteConfig.address}</p>
            </div>
            {siteConfig.farms.map((farm) => (
              <div key={farm} className="rounded-2xl border border-border bg-card p-6">
                <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-semibold text-foreground">Farm — {farm.split(",")[0]}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{farm}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="flex flex-col items-center gap-5 rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="font-serif text-2xl font-bold md:text-3xl">
            Want to learn more or work with us?
          </h2>
          <Button asChild size="lg" variant="secondary">
            <Link href="/contact">
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
