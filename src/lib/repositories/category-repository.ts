import { Category } from "@/types/category"
import { categories as localCategories } from "@/data/categories"
import { client } from "@/sanity/lib/client"
import { isSanityConfigured } from "@/sanity/env"

const CATEGORY_PROJECTION = `{
  "id": _id,
  "slug": slug.current,
  name,
  description,
  "image": image.asset->url,
  "sortOrder": coalesce(sortOrder, 999)
}`

export async function getCategories(): Promise<Category[]> {
  if (isSanityConfigured && client) {
    return await client.fetch<Category[]>(
      `*[_type == "category"] | order(sortOrder asc) ${CATEGORY_PROJECTION}`,
      {},
      { next: { revalidate: 60 } }
    )
  }

  return [...localCategories].sort((a, b) => a.sortOrder - b.sortOrder)
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  if (isSanityConfigured && client) {
    const category = await client.fetch<Category | null>(
      `*[_type == "category" && slug.current == $slug][0] ${CATEGORY_PROJECTION}`,
      { slug },
      { next: { revalidate: 60 } }
    )
    return category || null
  }

  return localCategories.find((c) => c.slug === slug) || null
}
