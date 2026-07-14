import type { Metadata } from "next"
import { getLocale, translations } from "@/lib/i18n"
import { renderHomePage } from "@/lib/pages"

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = getLocale(params.locale)
  const t = translations[locale].home

  return {
    title: t.title,
    description: t.description,
  }
}

export default async function LocalizedHomePage({ params }: { params: { locale: string } }) {
  const locale = getLocale(params.locale)
  return renderHomePage(locale)
}
