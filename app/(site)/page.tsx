import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import {
  Sprout,
  Users,
  Globe2,
  Wheat,
  ArrowRight,
  ShieldCheck,
  Truck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { getProducts } from "@/app/actions/products"
import { siteConfig } from "@/lib/site"

function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1">
      {children}
    </Link>
  )
}

export default async function HomePage() {
  const products = await getProducts()
  const featured = products.filter((p) => p.featured).slice(0, 3)

  const stats = [
    { icon: Users, value: "1,200+", label: "Jobs created" },
    { icon: Wheat, value: "6", label: "Core crops" },
    { icon: Globe2, value: "10+", label: "Export markets" },
    { icon: Sprout, value: siteConfig.established, label: "Established" },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero-farm.png"
            alt="Aerial view of farmland at golden hour"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.25_0.04_158/0.92)] via-[oklch(0.25_0.04_158/0.75)] to-[oklch(0.25_0.04_158/0.35)]" />
        </div>

        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-24 md:px-6 md:py-32">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
            Ethiopian Agricultural Development
          </span>
          <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight text-balance text-white md:text-5xl lg:text-6xl">
            Cultivating growth for Ethiopia and the world
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-white/85">
            {siteConfig.name} grows premium sesame, cotton, pulses and grains
            across the fertile lands of Humera and Gambela — creating jobs,
            strengthening food security, and exporting quality to global markets.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button size="lg" className="bg-white/90 text-primary hover:bg-white">
              <ActionLink href="/products">
                Explore our crops
                <ArrowRight className="h-4 w-4" />
              </ActionLink>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <ActionLink href="/about">About us</ActionLink>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-12 md:grid-cols-4 md:px-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-2xl font-bold text-foreground">
                {value}
              </span>
              <span className="text-sm text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Intro / value props */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">
              Who we are
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-balance text-foreground md:text-4xl">
              A modern agribusiness rooted in Ethiopian soil
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Since {siteConfig.established}, we have grown from a family farming
              venture into an integrated agricultural enterprise. We combine
              modern irrigation, sustainable practices, and dedicated local teams
              to produce crops that feed families and reach international markets.
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Quality you can trust",
                  text: "Export-grade crops meeting international standards.",
                },
                {
                  icon: Users,
                  title: "Community first",
                  text: "Thousands of seasonal and permanent jobs across our farms.",
                },
                {
                  icon: Truck,
                  title: "Reliable supply",
                  text: "Consistent volumes for domestic buyers and global exporters.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{title}</p>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/farmers-field.png"
              alt="Farm workers harvesting crops together"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                Our crops
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
                Featured products
              </h2>
            </div>
            <Button variant="outline">
              <ActionLink href="/products">
                View all products
                <ArrowRight className="h-4 w-4" />
              </ActionLink>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="flex flex-col items-center gap-6 rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground">
          <h2 className="max-w-2xl font-serif text-3xl font-bold text-balance md:text-4xl">
            Partner with us for reliable, quality Ethiopian crops
          </h2>
          <p className="max-w-xl text-primary-foreground/85">
            Whether you are a domestic buyer or an international importer, our team
            is ready to discuss volumes, quality, and delivery.
          </p>
          <Button size="lg" variant="secondary">
            <ActionLink href="/contact">
              Contact our team
              <ArrowRight className="h-4 w-4" />
            </ActionLink>
          </Button>
        </div>
      </section>
    </>
  )
}
