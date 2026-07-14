import { renderAboutPage } from "@/lib/pages"
import { translations } from "@/lib/i18n"

export const metadata = {
  title: translations.en.about.title,
  description: translations.en.about.summary,
}

export default function AboutPage() {
  return renderAboutPage("en")
}
