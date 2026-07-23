import Image from "next/image"
import type { Product } from "@/app/actions/products"

export function ProductCard({ product, categoryLabel }: { product: Product; categoryLabel: string }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl || "/placeholder.svg"}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="min-w-0">
          <h3 className="truncate font-serif text-lg font-semibold text-foreground">{product.name}</h3>
          {product.nameAm && <p className="mt-0.5 truncate text-sm font-medium text-primary">{product.nameAm}</p>}
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {product.shortDescription}
        </p>
        <span className="mt-4 w-fit rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
          {categoryLabel}
        </span>
      </div>
    </article>
  )
}
