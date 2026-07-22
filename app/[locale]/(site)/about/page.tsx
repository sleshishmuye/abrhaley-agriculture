import type { Metadata } from "next"
import { getLocale, translations } from "@/lib/i18n"
import { renderAboutPage } from "@/lib/pages"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params
  const locale = getLocale(localeParam)
  const t = translations[locale].about

  return {
    title: t.title,
    description: t.summary,
  }
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params
  const locale = getLocale(localeParam)
  return renderAboutPage(locale)
}