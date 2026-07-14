import { renderProductsPage } from "@/lib/pages"
import { translations } from "@/lib/i18n"

export const metadata = {
  title: translations.en.products.title,
  description: translations.en.products.summary,
}

export default async function ProductsPage() {
  return renderProductsPage("en")
}
