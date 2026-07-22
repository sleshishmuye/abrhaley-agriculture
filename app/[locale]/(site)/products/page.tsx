import type { Metadata } from "next"
import { getLocale, translations } from "@/lib/i18n"
import { renderProductsPage } from "@/lib/pages"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params
  const locale = getLocale(localeParam)
  const t = translations[locale].products

  return {
    title: t.title,
    description: t.summary,
  }
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params
  const locale = getLocale(localeParam)
  return renderProductsPage(locale)
}