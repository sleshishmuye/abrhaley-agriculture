import type { Metadata } from "next"
import { getLocale, translations } from "@/lib/i18n"
import { renderContactPage } from "@/lib/pages"

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = getLocale(params.locale)
  const t = translations[locale].contact

  return {
    title: t.title,
    description: t.description,
  }
}

export default function LocalizedContactPage({ params }: { params: { locale: string } }) {
  const locale = getLocale(params.locale)
  return renderContactPage(locale)
}
