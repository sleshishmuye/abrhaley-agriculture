"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { Sprout, MapPin, Mail, Phone } from "lucide-react"
import { navLinks, siteConfig } from "@/lib/site"
import { getLocale, localizePath, translations } from "@/lib/i18n"

export function SiteFooter() {
  const params = useParams()
  const locale = getLocale(params.locale)
  const t = translations[locale]

  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
              <Sprout className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-serif text-base font-bold">{siteConfig.shortName}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-sidebar-foreground/75">
            {siteConfig.name}. Established {siteConfig.established}, growing quality
            crops across Ethiopia — creating jobs, strengthening food security, and
            exporting to the world.
          </p>
          <p className="mt-3 text-sm text-sidebar-foreground/60">{siteConfig.nameAm}</p>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-sidebar-foreground/90">
            {t.footer.explore}
          </h3>
          <ul className="mt-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={localizePath(locale, link.href)}
                  className="text-sm text-sidebar-foreground/75 transition-colors hover:text-sidebar-primary"
                >
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-sidebar-foreground/90">
            {t.footer.contact}
          </h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-sidebar-foreground/75">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sidebar-primary" aria-hidden="true" />
              <span>{siteConfig.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-sidebar-primary" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-sidebar-primary">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-sidebar-primary" aria-hidden="true" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-sidebar-primary">
                {siteConfig.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sidebar-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-sidebar-foreground/60 md:flex-row md:px-6">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <Link href={localizePath(locale, "/admin")} className="hover:text-sidebar-primary">
            {t.footer.admin}
          </Link>
        </div>
      </div>
    </footer>
  )
}
