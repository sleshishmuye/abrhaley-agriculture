import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { getLocale, locales, translations } from "@/lib/i18n"

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params
  const locale = getLocale(localeParam)
  const t = translations[locale].home

  return {
    title: t.title,
    description: t.description,
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: localeParam } = await params
  const locale = getLocale(localeParam)

  return <SiteShell locale={locale}>{children}</SiteShell>
}
