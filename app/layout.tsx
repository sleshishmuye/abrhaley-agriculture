import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { getLocale } from '@/lib/i18n'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Abrhaley Yideg Agricultural Development',
    template: '%s | Abrhaley Yideg Agricultural Development',
  },
  description:
    'Abrhaley Yideg Agricultural Development PLC, an Ethiopian agribusiness cultivating sesame, cotton, pulses and grains across Humera and Gambela, creating jobs, strengthening food security, and exporting quality crops worldwide.',
  generator: 'v0.app',
  icons: {
    icon: '/icon1-tab.svg',
    shortcut: '/icon1-tab.svg',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2f5233',
}

export default function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: { locale?: string }
}>) {
  const locale = getLocale(params?.locale)
  const lang = locale === 'am' ? 'am' : 'en'

  return (
    <html lang={lang} className={`${inter.variable} ${poppins.variable} bg-background`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" enableSystem>
          {children}
          <Toaster />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
