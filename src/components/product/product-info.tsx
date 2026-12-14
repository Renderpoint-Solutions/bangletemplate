"use client"

import { useState } from "react"
import { Product } from "@/types/product"
import { SiteSettings } from "@/types/site"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import { MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProductInfoProps {
  product: Product
  settings: SiteSettings
  selectedColor: string
  previewColor: string | null
  onColorSelect: (color: string) => void
  onColorPreview: (color: string | null) => void
}

export function ProductInfo({
  product,
  settings,
  selectedColor,
  previewColor,
  onColorSelect,
  onColorPreview,
}: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const isOutOfStock = product.availability === "out-of-stock"

  const handleAddToCart = () => {
    if (isOutOfStock) return
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      color: selectedColor,
      quantity,
      image: product.images[0] || "/images/bang1.png",
    })
  }

  const hasPrice = typeof product.price === "number" && product.price > 0

  const handleEnquiry = () => {
    const priceLine = hasPrice
      ? `\nPrice: ₹${product.price!.toLocaleString("en-IN")} × ${quantity} = ₹${(product.price! * quantity).toLocaleString("en-IN")}`
      : "\nPrice: On enquiry"
    const message = encodeURIComponent(
      `Hi ${settings.brandName}, I'm interested in the ${product.name} bangle (Colour: ${selectedColor}, Qty: ${quantity}).${priceLine}\nIs it available?`
    )
    window.open(
      `https://wa.me/${settings.whatsappNumber}?text=${message}`,
      "_blank"
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="text-[11px] uppercase tracking-[0.3em] font-semibold text-brown-soft mb-3">
        {product.category}
      </div>

      <h1 className="font-cormorant text-display-md text-brown-dark font-medium mb-4">
        {product.name}
      </h1>

      {/* Badges/Price area */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-8 border-b border-line-light">
        {hasPrice ? (
          <span className="font-cormorant text-2xl font-semibold text-brown-dark">
            ₹{product.price!.toLocaleString("en-IN")}
          </span>
        ) : (
          <span className="text-xs uppercase tracking-widest text-brown-soft font-medium">
            Price on enquiry
          </span>
        )}

        {product.availability === "in-stock" ? (
          <span className="text-xs uppercase tracking-widest text-[#567a5b] font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#567a5b]"></span> In
            Stock
          </span>
        ) : product.availability === "made-to-order" ? (
          <span className="text-xs uppercase tracking-widest text-gold font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span> Made to
            Order
          </span>
        ) : (
          <span className="text-xs uppercase tracking-widest text-red-800 font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-800"></span> Sold
            Out
          </span>
        )}
      </div>

      <div className="font-body text-brown/90 leading-[1.8] text-[15px] mb-10 space-y-4">
        <p>{product.description}</p>
      </div>

      {product.colors.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xs uppercase tracking-widest font-semibold text-brown-dark mb-4">
            Select Colour:{" "}
            <span className="text-brown-soft font-normal">
              {previewColor ?? selectedColor}
            </span>
          </h3>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((color) => {
              const isSelected = selectedColor === color
              return (
                <button
                  type="button"
                  key={color}
                  onClick={() => onColorSelect(color)}
                  onPointerEnter={() => onColorPreview(color)}
                  onPointerLeave={() => onColorPreview(null)}
                  onFocus={() => onColorPreview(color)}
                  onBlur={() => onColorPreview(null)}
                  className={cn(
                    "group flex items-center gap-2 px-3 py-1.5 border rounded-sm transition-all",
                    isSelected
                      ? "border-brown-dark bg-cream-light ring-1 ring-brown-dark"
                      : "border-line-light bg-cream-light/50 hover:border-brown"
                  )}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-line-dark shadow-sm transition-transform group-hover:scale-110"
                    style={{ backgroundColor: color.toLowerCase() }}
                  />
                  <span className="text-sm">{color}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Quantity Selector */}
      <div className="mb-8">
        <h3 className="text-xs uppercase tracking-widest font-semibold text-brown-dark mb-3">
          Quantity
        </h3>
        <div className="inline-flex items-center border border-line-light bg-cream-light">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-2 text-brown hover:text-brown-dark transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span className="px-4 text-sm font-medium text-brown-dark">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-2 text-brown hover:text-brown-dark transition-colors"
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      <div className="mt-auto pt-8 border-t border-line-light flex flex-col sm:flex-row gap-4">
        <Button
          className="w-full sm:flex-1 h-14 text-sm gap-2"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
        >
          <ShoppingBag size={18} />
          {isOutOfStock ? "Sold Out" : "Add to Bag"}
        </Button>
        <Button
          variant="outline"
          className="w-full sm:flex-1 h-14 text-sm gap-2"
          onClick={handleEnquiry}
        >
          <MessageCircle size={18} />
          WhatsApp Us
        </Button>
      </div>

      <div className="mt-6 text-center text-[10px] uppercase tracking-widest text-brown-soft">
        Call us at {settings.contactPhones[0]} for immediate assistance
      </div>
    </div>
  )
}
