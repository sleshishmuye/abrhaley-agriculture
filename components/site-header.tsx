"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { navLinks, siteConfig } from "@/lib/site"
import { localeNames, locales, translations, localizePath, switchLocalePath } from "@/lib/i18n"
import type { Locale } from "@/lib/i18n"

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const t = translations[locale]
  const languageHref = (targetLocale: Locale) => switchLocalePath(pathname, targetLocale)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-4 px-4 py-3 md:min-h-24 md:px-6">
        <Link
          href={localizePath(locale, "/")}
          className="flex items-center gap-3 sm:gap-4"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo-agri.png"
            alt="Abrhaley Yideg Logo"
            width={72}
            height={72}
            className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
            priority
          />
          <div className="min-w-0">
            <p className="font-serif text-base font-bold leading-tight text-foreground sm:text-lg">
              {siteConfig.shortName}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:text-xs">
              Agricultural Development
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const href = localizePath(locale, link.href)
            const active =
              link.href === "/"
                ? pathname === "/" || pathname === `/${locale}`
                : pathname.startsWith(href)
            return (
              <Link
                key={link.href}
                href={href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                )}
              >
                {t.nav[link.key]}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <div className="flex items-center gap-2 rounded-full border border-border bg-card p-1">
            {locales.map((localeKey) => (
              <Link
                key={localeKey}
                href={languageHref(localeKey)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  localeKey === locale
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
                )}
                onClick={() => setOpen(false)}
              >
                {localeNames[localeKey]}
              </Link>
            ))}
          </div>
          <Button asChild size="sm">
            <Link href={localizePath(locale, "/contact")}>{t.nav.contact}</Link>
          </Button>
        </div>

        <button
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/70 bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3" aria-label="Mobile">
            {navLinks.map((link) => {
              const href = localizePath(locale, link.href)
              const active =
                link.href === "/"
                  ? pathname === "/" || pathname === `/${locale}`
                  : pathname.startsWith(href)
              return (
                <Link
                  key={link.href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium",
                    active
                      ? "bg-secondary text-secondary-foreground"
                      : "text-muted-foreground hover:bg-secondary/60",
                  )}
                >
                  {t.nav[link.key]}
                </Link>
              )
            })}
            <div className="mt-3 flex flex-wrap gap-2">
              {locales.map((localeKey) => (
                <Link
                  key={localeKey}
                  href={languageHref(localeKey)}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-full border border-border px-3 py-2 text-xs font-medium transition-colors",
                    localeKey === locale
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
                  )}
                >
                  {localeNames[localeKey]}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
