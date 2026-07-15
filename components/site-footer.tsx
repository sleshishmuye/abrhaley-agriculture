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

        <div className="md:col-span-4">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-sidebar-foreground/90">
              {t.footer.social}
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-slate-950/90 p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:bg-slate-900/95 hover:shadow-[0_24px_60px_-40px_rgba(59,130,246,0.6)]"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1877F2] text-white shadow-md transition duration-300 group-hover:scale-105">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.797c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.772-1.63 1.562v1.875h2.773l-.444 2.888h-2.33v6.99C18.343 21.128 22 16.991 22 12z"/>
                  </svg>
                </span>
                <div className="mt-6">
                  <p className="font-medium text-sidebar-foreground">{t.footer.facebookTitle}</p>
                  <p className="mt-2 text-xs leading-5 text-sidebar-foreground/60">{t.footer.facebookDesc}</p>
                </div>
              </a>

              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-slate-950/90 p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-red-500/60 hover:bg-slate-900/95 hover:shadow-[0_24px_60px_-40px_rgba(239,68,68,0.6)]"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF0000] text-white shadow-md transition duration-300 group-hover:scale-105">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a2.996 2.996 0 0 0-2.113-2.115C19.58 3.5 12 3.5 12 3.5s-7.58 0-9.385.571A2.996 2.996 0 0 0 .502 6.186 31.005 31.005 0 0 0 0 12a31.005 31.005 0 0 0 .502 5.814 2.996 2.996 0 0 0 2.113 2.115C4.42 20.5 12 20.5 12 20.5s7.58 0 9.385-.571a2.996 2.996 0 0 0 2.113-2.115A31.005 31.005 0 0 0 24 12a31.005 31.005 0 0 0-.502-5.814ZM9.75 15.02V8.98l5.5 3.02-5.5 3.02Z"/>
                  </svg>
                </span>
                <div className="mt-6">
                  <p className="font-medium text-sidebar-foreground">{t.footer.youtubeTitle}</p>
                  <p className="mt-2 text-xs leading-5 text-sidebar-foreground/60">{t.footer.youtubeDesc}</p>
                </div>
              </a>

              <a
                href="https://www.tiktok.com"
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-slate-950/90 p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-fuchsia-500/60 hover:bg-slate-900/95 hover:shadow-[0_24px_60px_-40px_rgba(236,72,153,0.6)]"
              >
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-md transition duration-300 group-hover:scale-105">
                  <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400 via-fuchsia-500 to-pink-500 opacity-40 blur-sm" />
                  <svg viewBox="0 0 256 256" className="relative h-7 w-7" aria-hidden="true">
                    <path fill="#69C9D0" d="M126.2 67.8c-2.4-0.2-4.7-0.2-6.8-0.2-10.6 0-20.8 3.8-28.8 10.9-8 7.1-12.5 16.6-12.5 27.3 0 11.9 5.4 22.5 14.9 30.1 3 2.4 6.3 4.2 9.9 5.6v-26.9c-1.9-1-3.4-2.3-4.7-3.9-2.9-3.4-4.3-7.4-4.3-11.8 0-8.6 7-15.6 15.6-15.6 1.7 0 3.4 0.3 5 0.9v-24.5Z"/>
                    <path fill="#EE1D52" d="M157.9 36.1c-3.8-1.2-7.7-1.9-11.8-1.9-1.1 0-2.1 0.1-3.2 0.2v21.3c3.3 0.1 6.5 0.7 9.5 1.7v20.8c-2.1-0.2-4.2-0.3-6.4-0.3-16.8 0-30.4 13.6-30.4 30.4 0 16.8 13.6 30.4 30.4 30.4 16.8 0 30.4-13.6 30.4-30.4V51.4c0-3.1-0.4-6.1-1.2-9.2Z"/>
                    <path fill="#FFFFFF" d="M141.6 65.4c-2.7-0.8-5.6-1.2-8.6-1.2-15.4 0-27.8 12.5-27.8 27.8 0 15.4 12.5 27.8 27.8 27.8 15.4 0 27.8-12.5 27.8-27.8v-8.2c-3.5-1.1-7.1-2-10.9-2.5-1.9-0.3-3.9-0.5-5.9-0.5-4.1 0-8 0.4-11.8 1.2V65.4Z"/>
                    <path fill="#000000" d="M128 88.2c-11.1 0-20.1 9-20.1 20.1s9 20.1 20.1 20.1 20.1-9 20.1-20.1v-9.1c-3.6-0.9-7.2-1.4-10.9-1.4-5.4 0-10.5 1.2-15.1 3.3V88.2Z" opacity="0.04"/>
                  </svg>
                </span>
                <div className="mt-6">
                  <p className="font-medium text-sidebar-foreground">{t.footer.tiktokTitle}</p>
                  <p className="mt-2 text-xs leading-5 text-sidebar-foreground/60">{t.footer.tiktokDesc}</p>
                </div>
              </a>

              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-slate-950/90 p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-emerald-500/60 hover:bg-slate-900/95 hover:shadow-[0_24px_60px_-40px_rgba(16,185,129,0.6)]"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-md transition duration-300 group-hover:scale-105">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M20.52 3.478A11.943 11.943 0 0 0 12 0C5.373 0 0 5.373 0 12c0 2.138.575 4.133 1.576 5.869L0 24l6.399-1.66A11.93 11.93 0 0 0 12 24c6.627 0 12-5.373 12-12 0-3.204-1.249-6.208-3.48-8.522Zm-8.725 16.447a9.442 9.442 0 0 1-4.804-1.31l-.343-.206-3.8.986.997-3.706-.223-.373A9.429 9.429 0 0 1 2.558 12c0-5.212 4.226-9.438 9.438-9.438 2.52 0 4.88.985 6.66 2.765a9.4 9.4 0 0 1 2.78 6.673c0 5.212-4.226 9.438-9.438 9.438Zm5.217-6.962c-.287-.143-1.699-.84-1.962-.938-.262-.099-.453-.143-.644.143-.192.286-.74.938-.908 1.13-.166.192-.333.214-.62.071-.287-.143-1.21-.446-2.305-1.416-.852-.76-1.427-1.697-1.596-1.983-.166-.286-.018-.44.125-.583.129-.129.287-.333.43-.5.143-.166.191-.286.286-.477.095-.192.048-.357-.024-.5-.071-.143-.644-1.55-.882-2.126-.232-.553-.468-.478-.644-.478h-.55c-.19 0-.5.071-.76.357-.262.286-1 1-1 2.444 0 1.444 1.024 2.842 1.166 3.037.143.192 2.016 3.074 4.887 4.307.684.295 1.216.472 1.63.603.684.214 1.308.184 1.8.112.549-.082 1.699-.694 1.938-1.365.24-.67.24-1.246.167-1.365-.071-.119-.262-.191-.55-.334Z"/>
                  </svg>
                </span>
                <div className="mt-6">
                  <p className="font-medium text-sidebar-foreground">{t.footer.whatsappTitle}</p>
                  <p className="mt-2 text-xs leading-5 text-sidebar-foreground/60">{t.footer.whatsappDesc}</p>
                </div>
              </a>
            </div>
          </div>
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
