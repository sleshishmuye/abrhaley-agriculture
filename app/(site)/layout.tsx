import type { ReactNode } from "react"
import { SiteShell } from "@/components/site-shell"
import { defaultLocale } from "@/lib/i18n"

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale={defaultLocale}>{children}</SiteShell>
}
