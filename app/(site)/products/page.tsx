import type { Metadata } from "next"
import { ProductCard } from "@/components/product-card"
import { getProducts } from "@/app/actions/products"

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore our range of crops — sesame, cotton, mung bean, maize, sorghum, and animal feed — grown across Humera and Gambela for domestic and export markets.",
}

export default async function ProductsPage() {
  const products = await getProducts()

  // Group by category, preserving sort order.
  const categories = Array.from(new Set(products.map((p) => p.category)))

  return (
    <>
      <section className="bg-sidebar text-sidebar-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <span className="text-sm font-semibold uppercase tracking-wide text-sidebar-primary">
            Our products
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold text-balance md:text-5xl">
            Quality crops from Ethiopian soil
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-sidebar-foreground/80">
            From premium export oilseeds to staple grains and processed feed, our
            harvests are cultivated with care and delivered with consistency.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        {products.length === 0 ? (
          <p className="text-center text-muted-foreground">
            Products are being updated. Please check back soon.
          </p>
        ) : (
          <div className="flex flex-col gap-14">
            {categories.map((category) => {
              const items = products.filter((p) => p.category === category)
              return (
                <div key={category}>
                  <div className="mb-6 flex items-center gap-4">
                    <h2 className="font-serif text-2xl font-bold text-foreground">
                      {category}
                    </h2>
                    <span className="h-px flex-1 bg-border" />
                    <span className="text-sm text-muted-foreground">
                      {items.length} {items.length === 1 ? "product" : "products"}
                    </span>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}
