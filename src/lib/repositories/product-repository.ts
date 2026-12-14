import { Product, ProductFilters } from "@/types/product"
import { products as localProducts } from "@/data/products"
import { client } from "@/sanity/lib/client"
import { isSanityConfigured } from "@/sanity/env"

const PRODUCT_PROJECTION = `{
  "id": _id,
  "slug": slug.current,
  name,
  description,
  shortDescription,
  "category": coalesce(category->slug.current, "uncategorized"),
  "colors": coalesce(colors, []),
  "images": coalesce(images[].asset->url, []),
  "featured": coalesce(featured, false),
  "isNew": coalesce(isNew, false),
  price,
  "availability": coalesce(availability, "in-stock"),
  "sortOrder": coalesce(sortOrder, 999),
  "createdAt": _createdAt
}`

function applyFiltersAndSort(
  items: Product[],
  filters?: ProductFilters
): Product[] {
  let result = [...items]

  if (filters) {
    if (filters.category && filters.category !== "all") {
      result = result.filter((p) => p.category === filters.category)
    }

    if (filters.color) {
      result = result.filter((p) =>
        p.colors.some((c) => c.toLowerCase() === filters.color?.toLowerCase())
      )
    }

    if (filters.availability) {
      result = result.filter((p) => p.availability === filters.availability)
    }

    if (filters.search) {
      const query = filters.search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.colors.some((c) => c.toLowerCase().includes(query))
      )
    }

    if (filters.sort) {
      switch (filters.sort) {
        case "newest":
          result.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )
          break
        case "name-asc":
          result.sort((a, b) => a.name.localeCompare(b.name))
          break
        case "name-desc":
          result.sort((a, b) => b.name.localeCompare(a.name))
          break
        case "featured":
        default:
          result.sort((a, b) => {
            if (a.featured === b.featured) return a.sortOrder - b.sortOrder
            return a.featured ? -1 : 1
          })
          break
      }
    }
  }

  return result
}

export async function getProducts(filters?: ProductFilters): Promise<Product[]> {
  if (isSanityConfigured && client) {
    const sanityProducts = await client.fetch<Product[]>(
      `*[_type == "product"] | order(sortOrder asc) ${PRODUCT_PROJECTION}`,
      {},
      { next: { revalidate: 60 } }
    )
    return applyFiltersAndSort(sanityProducts, filters)
  }

  return applyFiltersAndSort(localProducts, filters)
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isSanityConfigured && client) {
    const product = await client.fetch<Product | null>(
      `*[_type == "product" && slug.current == $slug][0] ${PRODUCT_PROJECTION}`,
      { slug },
      { next: { revalidate: 60 } }
    )
    return product || null
  }

  return localProducts.find((p) => p.slug === slug) || null
}

export async function getFeaturedProducts(): Promise<Product[]> {
  if (isSanityConfigured && client) {
    return await client.fetch<Product[]>(
      `*[_type == "product" && featured == true] | order(sortOrder asc) ${PRODUCT_PROJECTION}`,
      {},
      { next: { revalidate: 60 } }
    )
  }

  return localProducts
    .filter((p) => p.featured)
    .sort((a, b) => a.sortOrder - b.sortOrder)
}
