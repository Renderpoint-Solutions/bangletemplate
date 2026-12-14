import fs from "node:fs"
import path from "node:path"
import { createClient } from "@sanity/client"

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local")
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const eqIndex = trimmed.indexOf("=")
    if (eqIndex === -1) continue
    const key = trimmed.slice(0, eqIndex).trim()
    let val = trimmed.slice(eqIndex + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    if (!process.env[key]) {
      process.env[key] = val
    }
  }
}

loadEnvLocal()

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"
const token = process.env.SANITY_API_TOKEN

if (!projectId || projectId === "your-project-id") {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local")
  process.exit(1)
}
if (!token) {
  console.error(
    "Missing SANITY_API_TOKEN in .env.local (create an Editor token in manage.sanity.io -> API -> Tokens)"
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-12-01",
  token,
  useCdn: false,
})

const imageAssetCache = new Map()

async function uploadLocalImage(publicRelativePath) {
  if (imageAssetCache.has(publicRelativePath)) {
    return imageAssetCache.get(publicRelativePath)
  }
  const fullPath = path.join(
    process.cwd(),
    "public",
    publicRelativePath.replace(/^\/+/, "")
  )
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Image not found: ${fullPath}`)
  }
  const stream = fs.createReadStream(fullPath)
  const asset = await client.assets.upload("image", stream, {
    filename: path.basename(fullPath),
  })
  imageAssetCache.set(publicRelativePath, asset._id)
  return asset._id
}

const categories = [
  {
    _id: "cat-traditional",
    slug: "traditional",
    name: "Traditional",
    description: "Classic glass bangles rooted in heritage.",
    sortOrder: 1,
  },
  {
    _id: "cat-modern",
    slug: "modern",
    name: "Modern",
    description: "Contemporary designs for the modern wardrobe.",
    sortOrder: 2,
  },
  {
    _id: "cat-bridal",
    slug: "bridal",
    name: "Bridal",
    description: "Exquisite collections for your special day.",
    sortOrder: 3,
  },
  {
    _id: "cat-festive",
    slug: "festive",
    name: "Festive",
    description: "Vibrant colours to celebrate joy.",
    sortOrder: 4,
  },
  {
    _id: "cat-everyday",
    slug: "everyday",
    name: "Everyday",
    description: "Subtle elegance for daily wear.",
    sortOrder: 5,
  },
]

const products = [
  {
    _id: "prod-1",
    slug: "ruby-glow",
    name: "Ruby Glow",
    description:
      "A deep, passionate red glass bangle that adds a touch of classic elegance to any outfit. Perfect for festive occasions and traditional wear.",
    shortDescription: "Deep red glass bangle with classic elegance.",
    categoryId: "cat-traditional",
    colors: ["Red"],
    images: ["/images/bang1.png"],
    featured: true,
    isNew: false,
    availability: "in-stock",
    sortOrder: 1,
  },
  {
    _id: "prod-2",
    slug: "rose-petal",
    name: "Rose Petal",
    description:
      "Soft pink hues reminiscent of fresh roses. This delicate piece is ideal for daytime events and everyday grace.",
    shortDescription: "Delicate soft pink glass bangle.",
    categoryId: "cat-everyday",
    colors: ["Pink"],
    images: ["/images/bang2.png"],
    featured: true,
    isNew: true,
    availability: "in-stock",
    sortOrder: 2,
  },
  {
    _id: "prod-3",
    slug: "emerald-bloom",
    name: "Emerald Bloom",
    description:
      "Rich green tones that symbolize growth and prosperity. A staple for traditional wardrobes with a modern twist.",
    shortDescription: "Rich green glass bangle for a modern twist.",
    categoryId: "cat-festive",
    colors: ["Green"],
    images: ["/images/bang3.png"],
    featured: true,
    isNew: false,
    availability: "in-stock",
    sortOrder: 3,
  },
  {
    _id: "prod-4",
    slug: "golden-sand",
    name: "Golden Sand",
    description:
      "Warm, earthy golden tones that pair beautifully with both cream and dark outfits. Adds a subtle shine to your aura.",
    shortDescription: "Warm golden-toned glass bangle.",
    categoryId: "cat-modern",
    colors: ["Gold", "Yellow"],
    images: ["/images/bang4.png"],
    featured: false,
    isNew: true,
    availability: "in-stock",
    sortOrder: 4,
  },
  {
    _id: "prod-5",
    slug: "peacock-teal",
    name: "Peacock Teal",
    description:
      "Vibrant teal blue inspired by majestic peacock feathers. A standout piece for evening events.",
    shortDescription: "Vibrant teal blue glass bangle.",
    categoryId: "cat-festive",
    colors: ["Teal", "Blue"],
    images: ["/images/bang5.png"],
    featured: true,
    isNew: false,
    availability: "made-to-order",
    sortOrder: 5,
  },
  {
    _id: "prod-6",
    slug: "lavender-mist",
    name: "Lavender Mist",
    description:
      "A calming, ethereal light purple that brings a serene touch to your style. Beautifully pairs with silver or platinum accents.",
    shortDescription: "Calming light purple glass bangle.",
    categoryId: "cat-modern",
    colors: ["Purple", "Lavender"],
    images: ["/images/bang1.png"],
    featured: false,
    isNew: false,
    availability: "in-stock",
    sortOrder: 6,
  },
  {
    _id: "prod-7",
    slug: "coral-sunset",
    name: "Coral Sunset",
    description:
      "Bright and lively coral shades that capture the essence of a summer evening. A playful addition to your collection.",
    shortDescription: "Bright coral glass bangle for a lively look.",
    categoryId: "cat-everyday",
    colors: ["Coral", "Orange"],
    images: ["/images/bang2.png"],
    featured: false,
    isNew: true,
    availability: "out-of-stock",
    sortOrder: 7,
  },
  {
    _id: "prod-8",
    slug: "midnight-blue",
    name: "Midnight Blue",
    description:
      "Deep, mysterious blue that evokes elegance and sophistication. The perfect accessory for formal occasions.",
    shortDescription: "Deep blue glass bangle for sophisticated elegance.",
    categoryId: "cat-traditional",
    colors: ["Blue", "Navy"],
    images: ["/images/bang3.png"],
    featured: true,
    isNew: false,
    availability: "in-stock",
    sortOrder: 8,
  },
]

async function main() {
  console.log(`Seeding Sanity project ${projectId} (${dataset})...`)

  for (const cat of categories) {
    await client.createOrReplace({
      _id: cat._id,
      _type: "category",
      name: cat.name,
      slug: { _type: "slug", current: cat.slug },
      description: cat.description,
      sortOrder: cat.sortOrder,
    })
    console.log(`  Category: ${cat.name}`)
  }

  for (const prod of products) {
    const imageRefs = []
    for (let i = 0; i < prod.images.length; i++) {
      const assetId = await uploadLocalImage(prod.images[i])
      imageRefs.push({
        _type: "image",
        _key: `img-${i}`,
        asset: { _type: "reference", _ref: assetId },
      })
    }

    await client.createOrReplace({
      _id: prod._id,
      _type: "product",
      name: prod.name,
      slug: { _type: "slug", current: prod.slug },
      description: prod.description,
      shortDescription: prod.shortDescription,
      category: { _type: "reference", _ref: prod.categoryId },
      colors: prod.colors,
      images: imageRefs,
      availability: prod.availability,
      featured: prod.featured,
      isNew: prod.isNew,
      sortOrder: prod.sortOrder,
    })
    console.log(`  Product: ${prod.name}`)
  }

  const heroAssetId = await uploadLocalImage("/images/coolpic.png")
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    brandName: "Valayal Aura",
    tagline: "Where Tradition Meets Trend",
    heroTitle: "Valayal Aura",
    heroDescription: "Add colour to your style.\nShine every day.",
    heroImage: {
      _type: "image",
      asset: { _type: "reference", _ref: heroAssetId },
    },
    contactPhones: ["9876543210", "9876543211"],
    whatsappNumber: "919876543210",
    instagramUrl: "https://instagram.com/valayalaura",
  })
  console.log("  Site Settings: Valayal Aura")
  console.log("Done! Open /studio to view and edit your content.")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
