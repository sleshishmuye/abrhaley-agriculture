import { renderHomePage } from "@/lib/pages"
import { translations } from "@/lib/i18n"

export const metadata = {
  title: translations.en.home.title,
  description: translations.en.home.description,
}

export default async function HomePage() {
  return renderHomePage("en")
}
