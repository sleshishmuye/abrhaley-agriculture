import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/app/actions/products"

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl || "/placeholder.svg"}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        {product.isExport && (
          <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground">
            Export crop
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg font-semibold text-foreground">
            {product.name}
          </h3>
          {product.nameAm && (
            <span className="text-sm text-muted-foreground">{product.nameAm}</span>
          )}
        </div>
        <span className="text-xs font-medium uppercase tracking-wide text-primary">
          {product.category}
        </span>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {product.shortDescription}
        </p>
      </div>
    </article>
  )
}
