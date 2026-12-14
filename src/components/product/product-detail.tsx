"use client"

import { useState } from "react"
import { Product } from "@/types/product"
import { SiteSettings } from "@/types/site"
import { ProductGallery } from "@/components/product/product-gallery"
import { ProductInfo } from "@/components/product/product-info"

interface ProductDetailProps {
  product: Product
  settings: SiteSettings
}

const colorImagesBySlug: Record<string, Record<string, string>> = {
  "midnight-blue": {
    blue: "/images/bang5.png",
    navy: "/images/bang67.png",
  },
}

export function ProductDetail({ product, settings }: ProductDetailProps) {
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] || "Default"
  )
  const [previewColor, setPreviewColor] = useState<string | null>(null)
  const colorImages = colorImagesBySlug[product.slug] ?? {}
  const activeColor = previewColor ?? selectedColor
  const previewImage = colorImages[activeColor.toLowerCase()]

  return (
    <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
      <ProductGallery
        images={product.images}
        productName={product.name}
        previewImage={previewImage}
      />
      <ProductInfo
        product={product}
        settings={settings}
        selectedColor={selectedColor}
        previewColor={previewColor}
        onColorSelect={setSelectedColor}
        onColorPreview={setPreviewColor}
      />
    </div>
  )
}
