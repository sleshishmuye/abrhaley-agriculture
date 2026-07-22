import type { Metadata } from "next"
import { getLocale, translations } from "@/lib/i18n"
import { renderContactPage } from "@/lib/pages"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params
  const locale = getLocale(localeParam)
  const t = translations[locale].contact

  return {
    title: t.title,
    description: t.description,
  }
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params
  const locale = getLocale(localeParam)
  return renderContactPage(locale)
}