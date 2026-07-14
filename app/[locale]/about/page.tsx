import type { Metadata } from "next"
import { getLocale, translations } from "@/lib/i18n"
import { renderAboutPage } from "@/lib/pages"

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = getLocale(params.locale)
  const t = translations[locale].about

  return {
    title: t.title,
    description: t.summary,
  }
}

export default function LocalizedAboutPage({ params }: { params: { locale: string } }) {
  const locale = getLocale(params.locale)
  return renderAboutPage(locale)
}
