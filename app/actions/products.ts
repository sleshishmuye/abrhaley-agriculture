"use server"

export type ProductInput = {
  name: string
  nameAm?: string
  category: string
  shortDescription?: string
  description?: string
  imageUrl?: string
  unit?: string
  isExport?: boolean
  featured?: boolean
  sortOrder?: number
}

export type Product = {
  id: number
  name: string
  nameAm: string | null
  slug: string
  category: string
  shortDescription: string | null
  description: string | null
  imageUrl: string | null
  unit: string | null
  isExport: boolean
  featured: boolean
  sortOrder: number
  userId: string
  createdAt: Date
  updatedAt: Date
}

const fallbackProducts: Product[] = [
  {
    id: 1,
    name: "Sesame",
    nameAm: "ሴሳም",
    slug: "sesame",
    category: "Oilseeds",
    shortDescription: "Premium Ethiopian sesame for food and export markets.",
    description:
      "High-quality sesame grown in Ethiopia with strong export demand and traceable sourcing.",
    imageUrl: "/images/sesame.png",
    unit: "MT",
    isExport: true,
    featured: true,
    sortOrder: 1,
    userId: "demo",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    name: "Cotton",
    nameAm: "ኮትተን",
    slug: "cotton",
    category: "Fibers",
    shortDescription: "Reliable cotton supply for domestic and global buyers.",
    description:
      "Well-managed cotton production with strong fiber quality and dependable volume.",
    imageUrl: "/images/cotton.png",
    unit: "MT",
    isExport: true,
    featured: true,
    sortOrder: 2,
    userId: "demo",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 3,
    name: "Pulses",
    nameAm: "ምግብ ነገር",
    slug: "pulses",
    category: "Grains",
    shortDescription: "Nutritious pulses supporting food security and trade.",
    description:
      "A diverse range of pulses grown with quality standards suited for both local and export channels.",
    imageUrl: "/images/mung-bean.png",
    unit: "MT",
    isExport: false,
    featured: true,
    sortOrder: 3,
    userId: "demo",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 4,
    name: "Maize",
    nameAm: "የዱቄት ስር",
    slug: "maize",
    category: "Grains",
    shortDescription: "High-yield maize for food and animal feed production.",
    description:
      "Premium maize grown for both local consumption and regional trade, with strong resistance to local pests and high productivity.",
    imageUrl: "/images/maize.png",
    unit: "MT",
    isExport: true,
    featured: false,
    sortOrder: 4,
    userId: "demo",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 5,
    name: "Sorghum",
    nameAm: "ሶርገም",
    slug: "sorghum",
    category: "Grains",
    shortDescription: "Reliable sorghum for cereals, fodder, and export markets.",
    description:
      "Sorghum with strong drought tolerance and good milling quality, ideal for food, feed, and commercial supply chains.",
    imageUrl: "/images/sorghum.png",
    unit: "MT",
    isExport: true,
    featured: false,
    sortOrder: 5,
    userId: "demo",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const localizedCropMetadata: Record<string, Pick<Product, "name" | "nameAm" | "category">> = {
  sesame: { name: "Sesame", nameAm: "ሰሊጥ", category: "Oilseeds" },
  cotton: { name: "Cotton", nameAm: "ጥጥ", category: "Fibers" },
  pulses: { name: "Mung Bean", nameAm: "ማሽ", category: "Pulses" },
  maize: { name: "Maize", nameAm: "በቆሎ", category: "Grains" },
  sorghum: { name: "Sorghum", nameAm: "ማሽላ", category: "Grains" },
}

for (const product of fallbackProducts) {
  Object.assign(product, localizedCropMetadata[product.slug])
}

// Public read — used by the marketing site.
export async function getProducts() {
  return fallbackProducts
}

export async function getProductBySlug(slug: string) {
  return fallbackProducts.find((product) => product.slug === slug) ?? null
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export async function createProduct(_input: ProductInput) {
  return null
}

export async function updateProduct(_id: number, _input: ProductInput) {
  return null
}

export async function deleteProduct(_id: number) {
  return null
}
