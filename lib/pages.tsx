import Image from "next/image"
import Link from "next/link"
import type { Locale } from "./i18n"
import { localizePath, translations } from "./i18n"
import { siteConfig } from "@/lib/site"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { getProducts } from "@/app/actions/products"
import {
  ArrowRight,
  Eye,
  Leaf,
  MapPin,
  Target,
  Award,
  HeartHandshake,
  Sprout,
  Users,
  Wheat,
  ShieldCheck,
  MessageSquare,
  Globe2,
  Mail,
  Phone,
} from "lucide-react"

function ActionLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1">
      {children}
    </Link>
  )
}

export async function renderHomePage(locale: Locale) {
  const t = translations[locale].home
  const products = await getProducts()
  const featured = products.filter((p) => p.featured).slice(0, 3)

  const stats = [
    { icon: Users, value: "1,200+", label: t.stats[0] },
    { icon: Wheat, value: "6", label: t.stats[1] },
    { icon: Globe2, value: "10+", label: t.stats[2] },
    { icon: Sprout, value: siteConfig.established, label: t.stats[3] },
  ]

  return (
    <>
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
            {t.pill}
          </span>
          <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight text-balance text-white md:text-5xl lg:text-6xl">
            {t.heading}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-white/85">
            {t.description}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button size="lg" className="bg-white/90 text-primary hover:bg-white">
              <ActionLink href={localizePath(locale, "/products")}>
                {t.productsCta}
                <ArrowRight className="h-4 w-4" />
              </ActionLink>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <ActionLink href={localizePath(locale, "/about")}>{t.aboutCta}</ActionLink>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-12 md:grid-cols-4 md:px-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-2xl font-bold text-foreground">{value}</span>
              <span className="text-sm text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">{t.whoWeAre}</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-balance text-foreground md:text-4xl">
              {t.whoWeAre}
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t.whoWeAreText}</p>
            <ul className="mt-6 flex flex-col gap-4">
              {t.valueCards.map(({ title, text }) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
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

      <section className="bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">{t.featuredSubtitle}</span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">{t.featuredTitle}</h2>
            </div>
            <Button variant="outline">
              <ActionLink href={localizePath(locale, "/products")}>
                {t.featuredCta}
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

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">{t.newsHeading}</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">{t.newsHeading}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.newsSubtitle}</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {t.newsItems.map((item) => (
                <div key={item.title} className="overflow-hidden rounded-3xl border border-border bg-secondary/10 shadow-sm">
                  <div className="relative h-48 w-full">
                    <Image
                      src={item.imageUrl ?? "/images/hero-farm.png"}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">{t.certificationsHeading}</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">{t.certificationsHeading}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.certificationsIntro}</p>
            <div className="mt-8 grid gap-6">
              {t.certifications.map((cert) => (
                <div key={cert.title} className="overflow-hidden rounded-3xl border border-border bg-secondary/10 shadow-sm">
                  <div className="relative h-40 w-full">
                    <Image
                      src={cert.imageUrl ?? "/images/farmers-field.png"}
                      alt={cert.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-foreground">{cert.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="flex flex-col items-center gap-6 rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground">
          <h2 className="max-w-2xl font-serif text-3xl font-bold text-balance md:text-4xl">{t.ctaHeading}</h2>
          <p className="max-w-xl text-primary-foreground/85">{t.ctaText}</p>
          <Button size="lg" variant="secondary">
            <ActionLink href={localizePath(locale, "/contact")}>
              {t.ctaButton}
              <ArrowRight className="h-4 w-4" />
            </ActionLink>
          </Button>
        </div>
      </section>
    </>
  )
}

export function renderAboutPage(locale: Locale) {
  const t = translations[locale].about

  return (
    <>
      <section className="bg-sidebar text-sidebar-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <span className="text-sm font-semibold uppercase tracking-wide text-sidebar-primary">{t.pageLabel}</span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold text-balance md:text-5xl">{t.heading}</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-sidebar-foreground/80">
            {siteConfig.name} ({siteConfig.nameAm}) is an integrated agricultural
            enterprise established in {siteConfig.established}, headquartered in {siteConfig.headOffice}.
          </p>
        </div>
      </section>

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
            <h2 className="font-serif text-3xl font-bold text-foreground">{t.storyHeading}</h2>
            <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground">
              <p>{t.storyText1}</p>
              <p>{t.storyText2}</p>
              <p>{t.storyText3}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.85fr] items-center">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">{t.ownerLabel}</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground">{t.ownerName}</h2>
            <p className="mt-2 text-sm font-medium text-muted-foreground">{t.ownerTitle}</p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{t.ownerQuote}</p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-card">
            <Image
              src="/images/hero-farm.png"
              alt={t.ownerName}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2 md:px-6">
          <div className="rounded-2xl border border-border bg-card p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-primary">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-serif text-2xl font-bold text-foreground">{t.missionTitle}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t.missionText}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-primary">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-serif text-2xl font-bold text-foreground">{t.visionTitle}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t.visionText}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">{t.valuesHeading}</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{t.valuesIntro}</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: Leaf, title: t.missionTitle, text: t.missionText },
            { icon: Award, title: t.visionTitle, text: t.visionText },
            { icon: HeartHandshake, title: t.valuesHeading, text: t.valuesIntro },
          ].map(({ icon: Icon, title, text }) => (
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

      <section className="bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="font-serif text-3xl font-bold text-foreground">{t.productsHeading}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6">
              <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-foreground">{t.headOffice}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{siteConfig.address}</p>
            </div>
            {siteConfig.farms.map((farm) => (
              <div key={farm} className="rounded-2xl border border-border bg-card p-6">
                <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-semibold text-foreground">{t.farmsHeading} — {farm.split(",")[0]}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{farm}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="flex flex-col items-center gap-5 rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="font-serif text-2xl font-bold md:text-3xl">{t.ctaHeading}</h2>
          <Button asChild size="lg" variant="secondary">
            <Link href={localizePath(locale, "/contact")}>{t.ctaButton}</Link>
          </Button>
        </div>
      </section>
    </>
  )
}

export async function renderProductsPage(locale: Locale) {
  const t = translations[locale].products
  const products = await getProducts()
  const categories = Array.from(new Set(products.map((p) => p.category)))

  return (
    <>
      <section className="bg-sidebar text-sidebar-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <span className="text-sm font-semibold uppercase tracking-wide text-sidebar-primary">{t.title}</span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold text-balance md:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-sidebar-foreground/80">{t.summary}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        {products.length === 0 ? (
          <p className="text-center text-muted-foreground">{t.empty}</p>
        ) : (
          <div className="flex flex-col gap-14">
            {categories.map((category) => {
              const items = products.filter((p) => p.category === category)
              return (
                <div key={category}>
                  <div className="mb-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                    <div>
                      <h2 className="font-serif text-2xl font-bold text-foreground">{category}</h2>
                      <span className="mt-2 block text-sm text-muted-foreground sm:hidden">
                        {t.itemsSuffix(items.length)}
                      </span>
                    </div>
                    <span className="hidden text-sm text-muted-foreground sm:inline-flex">
                      {t.itemsSuffix(items.length)}
                    </span>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {items.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}

export function renderContactPage(locale: Locale) {
  const t = translations[locale].contact

  return (
    <>
      <section className="bg-sidebar text-sidebar-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <span className="text-sm font-semibold uppercase tracking-wide text-sidebar-primary">{t.pageLabel}</span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold text-balance md:text-5xl">{t.heading}</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-sidebar-foreground/80">{t.description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.95fr]">
          <div className="space-y-8">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t.headOffice}</p>
                  <h2 className="mt-2 font-serif text-3xl font-bold text-foreground">{siteConfig.headOffice}</h2>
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
                <h3 className="mt-5 font-semibold text-foreground">{t.email}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.sendMessageIntro}</p>
                <a href={`mailto:${siteConfig.email}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                  {siteConfig.email}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-semibold text-foreground">{t.phone}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.sendMessageIntro}</p>
                <a href={`tel:${siteConfig.phone}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                  {siteConfig.phone}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-semibold text-foreground">{t.message}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.sendMessageIntro}</p>
                <p className="mt-4 text-sm font-medium text-muted-foreground">{t.privacy}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t.sendMessageTitle}</p>
                <p className="text-sm text-muted-foreground">{t.sendMessageIntro}</p>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-border">
              <iframe
                title="Office location map"
                src="https://www.google.com/maps?q=8.983066145939777,38.764880780524564&z=15&output=embed"
                className="h-64 w-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>

            <form className="mt-8 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-foreground">
                  {t.nameLabel}
                  <input
                    type="text"
                    placeholder={t.nameLabel}
                    className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="block text-sm font-medium text-foreground">
                  {t.emailLabel}
                  <input
                    type="email"
                    placeholder={t.emailLabel}
                    className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-foreground">
                {t.companyLabel}
                <input
                  type="text"
                  placeholder={t.companyLabel}
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              <label className="block text-sm font-medium text-foreground">
                {t.messageLabel}
                <textarea
                  rows={6}
                  placeholder={t.messageLabel}
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">{t.privacy}</p>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  {t.submit}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
