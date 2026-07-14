import type { Metadata } from "next"
import { getLocale, translations } from "@/lib/i18n"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export function generateStaticParams() {
  return [
    { locale: "en" },
    { locale: "am" },
    { locale: "ti" },
  ]
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = getLocale(params.locale)
  const t = translations[locale].home

  return {
    title: t.title,
    description: t.description,
  }
}

export default function LocaleLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}
