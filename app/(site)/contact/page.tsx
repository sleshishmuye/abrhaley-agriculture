import { renderContactPage } from "@/lib/pages"
import { translations } from "@/lib/i18n"

export const metadata = {
  title: translations.en.contact.title,
  description: translations.en.contact.description,
}

export default function ContactPage() {
  return renderContactPage("en")
}
