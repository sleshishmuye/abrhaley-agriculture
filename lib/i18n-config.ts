export type Locale = "en" | "am"

export const defaultLocale: Locale = "en"

export const locales: Locale[] = ["en", "am"]

export const localeNames: Record<Locale, string> = {
  en: "EN",
  am: "አማ",
}

export const isLocale = (value: string): value is Locale => locales.includes(value as Locale)

export const getLocale = (locale?: string | string[]): Locale => {
  if (Array.isArray(locale)) {
    locale = locale[0]
  }

  return locale && isLocale(locale) ? locale : defaultLocale
}

export const stripLocaleFromPath = (path?: string | null) => {
  const normalizedPath = !path || path === "" ? "/" : path.startsWith("/") ? path : `/${path}`
  const [, firstSegment, ...rest] = normalizedPath.split("/")

  if (!firstSegment || !isLocale(firstSegment)) {
    return normalizedPath
  }

  return rest.length > 0 ? `/${rest.join("/")}` : "/"
}

export const localizePath = (locale: Locale, path: string) => {
  const basePath = stripLocaleFromPath(path)

  if (locale === defaultLocale) {
    return basePath
  }

  return basePath === "/" ? `/${locale}` : `/${locale}${basePath}`
}

export const switchLocalePath = (path: string | null | undefined, targetLocale: Locale) =>
  localizePath(targetLocale, stripLocaleFromPath(path))
