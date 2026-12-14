"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"

interface CartDrawerProps {
  whatsappNumber: string
  brandName: string
}

export function CartDrawer({ whatsappNumber, brandName }: CartDrawerProps) {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart()
  const [customerNote, setCustomerNote] = useState("")

  if (!isOpen) return null

  const hasAnyPrice = items.some((item) => typeof item.price === "number" && item.price > 0)

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return

    const lines = items.map((item, idx) => {
      const hasItemPrice = typeof item.price === "number" && item.price > 0
      const priceText = hasItemPrice
        ? ` — ₹${item.price!.toLocaleString("en-IN")} × ${item.quantity} = ₹${(item.price! * item.quantity).toLocaleString("en-IN")}`
        : " — Price on enquiry"
      return `${idx + 1}. ${item.name} (Colour: ${item.color}) × ${item.quantity}${priceText}`
    })

    const messageParts = [
      `Hi ${brandName}, I would like to place an order:`,
      "",
      ...lines,
    ]

    if (hasAnyPrice) {
      messageParts.push("", `Estimated Total: ₹${totalPrice.toLocaleString("en-IN")}`)
    }

    if (customerNote.trim()) {
      messageParts.push("", `Note / Bangle Size: ${customerNote.trim()}`)
    }

    const encoded = encodeURIComponent(messageParts.join("\n"))
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, "_blank")
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brown-dark/40 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside className="relative z-10 w-full max-w-md bg-cream border-l border-line-dark h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-line-light bg-cream-light">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} className="text-brown-dark" />
            <h2 className="font-cormorant text-2xl text-brown-dark font-medium">
              Your Bag ({totalItems})
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 text-brown-soft hover:text-brown-dark transition-colors"
            aria-label="Close bag"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag size={36} className="text-brown-soft/40 mb-4" />
              <p className="font-cormorant text-xl text-brown-dark mb-2">
                Your bag is empty
              </p>
              <p className="text-xs text-brown-soft mb-6 max-w-xs">
                Explore our glass bangle collection and add your favourite pieces to order via WhatsApp.
              </p>
              <Button variant="outline" onClick={closeCart} asChild>
                <Link href="/collection">Browse Collection</Link>
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.id}-${item.color}`}
                className="flex gap-4 pb-5 border-b border-line-light/70"
              >
                <Link
                  href={`/collection/${item.slug}`}
                  onClick={closeCart}
                  className="relative w-20 h-24 shrink-0 bg-cream-light border border-line-light overflow-hidden"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-contain p-1.5"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/collection/${item.slug}`}
                        onClick={closeCart}
                        className="font-cormorant text-lg text-brown-dark hover:text-gold transition-colors block truncate"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-brown-soft">
                        Colour: {item.color}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.color)}
                      className="text-brown-soft hover:text-red-800 transition-colors p-1"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-line-light bg-cream-light">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.color, item.quantity - 1)
                        }
                        className="px-2 py-1 text-brown hover:text-brown-dark transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2.5 text-xs font-medium text-brown-dark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.color, item.quantity + 1)
                        }
                        className="px-2 py-1 text-brown hover:text-brown-dark transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {typeof item.price === "number" && item.price > 0 && (
                      <span className="text-sm font-medium text-brown-dark">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-line-light bg-cream-light space-y-4">
            <div>
              <label
                htmlFor="cart-note"
                className="block text-[10px] uppercase tracking-widest text-brown-soft mb-1.5"
              >
                Bangle Size / Delivery Note (Optional)
              </label>
              <input
                id="cart-note"
                type="text"
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
                placeholder="e.g. Size 2.4, Chennai"
                className="w-full px-3 py-2 text-sm bg-cream border border-line-light focus:outline-none focus:border-brown text-brown-dark placeholder:text-brown-soft/50"
              />
            </div>

            {hasAnyPrice && (
              <div className="flex items-center justify-between text-sm pt-1">
                <span className="uppercase tracking-widest text-xs text-brown-soft">
                  Estimated Subtotal
                </span>
                <span className="font-cormorant text-xl font-semibold text-brown-dark">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>
            )}

            <Button
              className="w-full h-12 gap-2 text-xs uppercase tracking-widest"
              onClick={handleWhatsAppCheckout}
            >
              <MessageCircle size={16} />
              Order via WhatsApp
            </Button>

            <button
              onClick={clearCart}
              className="w-full text-center text-[10px] uppercase tracking-widest text-brown-soft hover:text-brown-dark transition-colors"
            >
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
