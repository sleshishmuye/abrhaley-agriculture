import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { defaultLocale, isLocale, stripLocaleFromPath } from "@/lib/i18n-config"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip middleware for non-page routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname === "/favicon.ico" ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  // Check if the pathname starts with a locale prefix
  const pathnameParts = pathname.split("/")
  const firstSegment = pathnameParts[1]

  if (firstSegment && isLocale(firstSegment)) {
    // /en/about -> redirect to /about
    if (firstSegment === defaultLocale) {
      const newPath = stripLocaleFromPath(pathname)
      return NextResponse.redirect(new URL(newPath, request.url))
    }
    // /am/about -> let through (already handled by [locale]/(site))
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
}
