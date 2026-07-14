import type { Metadata } from "next"
import { getLocale, translations } from "@/lib/i18n"
import { renderProductsPage } from "@/lib/pages"

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = getLocale(params.locale)
  const t = translations[locale].products

  return {
    title: t.title,
    description: t.summary,
  }
}

export default async function LocalizedProductsPage({ params }: { params: { locale: string } }) {
  const locale = getLocale(params.locale)
  return renderProductsPage(locale)
}
