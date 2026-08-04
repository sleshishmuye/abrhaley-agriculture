"use client"

import type { ComponentProps } from "react"
import Link from "next/link"
import Image from "next/image" // ✅ Image component እዚህ ጋር ተጨምሯል
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react"
import { SiTiktok } from "react-icons/si"
import { navLinks, siteConfig } from "@/lib/site"
import { localizePath, translations } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import type { Locale } from "@/lib/i18n"

function FacebookIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.797c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.772-1.63 1.562v1.875h2.773l-.444 2.888h-2.33v6.99C18.343 21.128 22 16.991 22 12z" />
    </svg>
  )
}

function YouTubeIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.498 6.186a2.996 2.996 0 0 0-2.113-2.115C19.58 3.5 12 3.5 12 3.5s-7.58 0-9.385.571A2.996 2.996 0 0 0 .502 6.186 31.005 31.005 0 0 0 0 12a31.005 31.005 0 0 0 .502 5.814 2.996 2.996 0 0 0 2.113 2.115C4.42 20.5 12 20.5 12 20.5s7.58 0 9.385-.571a2.996 2.996 0 0 0 2.113-2.115A31.005 31.005 0 0 0 24 12a31.005 31.005 0 0 0-.502-5.814ZM9.75 15.02V8.98l5.5 3.02-5.5 3.02Z" />
    </svg>
  )
}

function WhatsAppIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.52 3.478A11.943 11.943 0 0 0 12 0C5.373 0 0 5.373 0 12c0 2.138.575 4.133 1.576 5.869L0 24l6.399-1.66A11.93 11.93 0 0 0 12 24c6.627 0 12-5.373 12-12 0-3.204-1.249-6.208-3.48-8.522Zm-8.725 16.447a9.442 9.442 0 0 1-4.804-1.31l-.343-.206-3.8.986.997-3.706-.223-.373A9.429 9.429 0 0 1 2.558 12c0-5.212 4.226-9.438 9.438-9.438 2.52 0 4.88.985 6.66 2.765a9.4 9.4 0 0 1 2.78 6.673c0 5.212-4.226 9.438-9.438 9.438Zm5.217-6.962c-.287-.143-1.699-.84-1.962-.938-.262-.099-.453-.143-.644.143-.192.286-.74.938-.908 1.13-.166.192-.333.214-.62.071-.287-.143-1.21-.446-2.305-1.416-.852-.76-1.427-1.697-1.596-1.983-.166-.286-.018-.44.125-.583.129-.129.287-.333.43-.5.143-.166.191-.286.286-.477.095-.192.048-.357-.024-.5-.071-.143-.644-1.55-.882-2.126-.232-.553-.468-.478-.644-.478h-.55c-.19 0-.5.071-.76.357-.262.286-1 1-1 2.444 0 1.444 1.024 2.842 1.166 3.037.143.192 2.016 3.074 4.887 4.307.684.295 1.216.472 1.63.603.684.214 1.308.184 1.8.112.549-.082 1.699-.694 1.938-1.365.24-.67.24-1.246.167-1.365-.071-.119-.262-.191-.55-.334Z" />
    </svg>
  )
}

function TelegramIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M21.45 3.17a1.5 1.5 0 0 0-1.56-.23L2.37 9.69a1.5 1.5 0 0 0 .08 2.83l4.14 1.31 1.58 5.02a1.5 1.5 0 0 0 2.48.62l2.25-2.28 4.38 3.21a1.5 1.5 0 0 0 2.35-.88l2.3-14.74a1.5 1.5 0 0 0-.49-1.61ZM8.65 13.12l8.7-5.48-6.64 6.4-.27 2.43-1.79-3.35Z" />
    </svg>
  )
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = translations[locale]
  const socialLinks = [
    {
      href: "https://facebook.com/YOUR_PAGE",
      title: t.footer.facebookTitle,
      description: t.footer.facebookDesc,
      iconClassName: "bg-[#1877F2] text-white",
      brandClassName: "group-hover:border-[#1877F2] group-hover:shadow-[0_0_24px_rgba(24,119,242,0.3)]",
      Icon: FacebookIcon,
      isExternal: true,
    },
    {
      href: "https://www.youtube.com",
      title: t.footer.youtubeTitle,
      description: t.footer.youtubeDesc,
      iconClassName: "bg-[#FF0000] text-white",
      brandClassName: "group-hover:border-[#FF0000] group-hover:shadow-[0_0_24px_rgba(255,0,0,0.25)]",
      Icon: YouTubeIcon,
      isExternal: true,
    },
    {
      href: "https://www.tiktok.com",
      title: t.footer.tiktokTitle,
      description: t.footer.tiktokDesc,
      iconClassName: "bg-[#000000] text-white",
      brandClassName: "group-hover:border-cyan-300 group-hover:shadow-[0_0_24px_rgba(105,201,208,0.28)]",
      Icon: SiTiktok,
      isExternal: true,
    },
    {
      href: "https://wa.me/251911233225",
      title: t.footer.whatsappTitle,
      description: t.footer.whatsappDesc,
      iconClassName: "bg-[#25D366] text-white",
      brandClassName: "group-hover:border-[#25D366] group-hover:shadow-[0_0_24px_rgba(37,211,102,0.28)]",
      Icon: WhatsAppIcon,
      isExternal: true,
    },
    {
      href: "https://t.me/YOUR_USERNAME",
      title: "Telegram",
      description: "Join our updates",
      iconClassName: "bg-[#24A1DE] text-white",
      brandClassName: "group-hover:border-[#24A1DE] group-hover:shadow-[0_0_24px_rgba(36,161,222,0.28)]",
      Icon: TelegramIcon,
      isExternal: true,
    },
    {
      href: `mailto:${siteConfig.email}`,
      title: "Email us",
      description: siteConfig.email,
      iconClassName: "bg-emerald-500 text-white",
      brandClassName: "group-hover:border-emerald-400 group-hover:shadow-[0_0_24px_rgba(52,211,153,0.28)]",
      Icon: Mail,
      isExternal: false,
    },
  ] as const

  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            {/* ✅ አይከኑ በኦሪጅናል Image Logo ተተክቷል */}
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
              <Image
                src="/images/logo.png" // የሎጎ ፋይልህ መንገድ (path)
                alt={siteConfig.shortName}
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="font-serif text-base font-bold">{siteConfig.shortName}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-sidebar-foreground/75">
            {siteConfig.name}. Established {siteConfig.established}, growing quality
            crops across Ethiopia, creating jobs, strengthening food security, and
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
                  {t.nav[link.key as keyof typeof t.nav]}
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

        <div className="border-y border-sidebar-border/70 py-8 md:col-span-4">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-sidebar-foreground/90">
                {t.footer.social}
              </h3>
              <p className="mt-1 text-sm text-sidebar-foreground/65">Follow our work and stay connected.</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {socialLinks.map(({ href, title, description, iconClassName, brandClassName, Icon, isExternal }) => (
              <a
                key={title}
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={title}
                className={cn(
                  "group flex min-h-[76px] items-center gap-3 rounded-xl border border-sidebar-border/70 bg-sidebar-accent/20 px-4 py-3.5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/50 hover:bg-sidebar-accent/45 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-primary",
                  brandClassName,
                )}
              >
                <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg shadow-sm ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105", iconClassName)}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1 self-center">
                  <span className="block truncate text-sm font-semibold leading-5 text-sidebar-foreground">{title}</span>
                  <span className="mt-0.5 block line-clamp-1 text-xs leading-4 text-sidebar-foreground/65">{description}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-sidebar-foreground/55 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sidebar-foreground" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-sidebar-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-sidebar-foreground/60 md:flex-row md:px-6">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <Link href={localizePath(locale, "/admin")} className="hover:text-sidebar-primary">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}