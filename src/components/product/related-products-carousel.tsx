"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Product } from "@/types/product"
import { ProductCard } from "@/components/collection/product-card"

interface RelatedProductsCarouselProps {
  products: Product[]
}

export function RelatedProductsCarousel({
  products,
}: RelatedProductsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  if (products.length === 0) return null

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return
    const amount = 320
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    })
  }

  return (
    <section className="mt-20 pt-16 border-t border-line-light">
      <div className="flex items-end justify-between gap-4 mb-10">
        <div>
          <div className="text-[11px] tracking-[0.32em] uppercase font-semibold text-brown-soft mb-2">
            Curated For You
          </div>
          <h2 className="font-cormorant text-display-sm md:text-display-md font-medium text-brown-dark">
            Featured Items You May Like
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll featured items left"
            className="w-10 h-10 border border-line-dark bg-cream-light flex items-center justify-center text-brown hover:text-gold hover:border-brown-dark transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll featured items right"
            className="w-10 h-10 border border-line-dark bg-cream-light flex items-center justify-center text-brown hover:text-gold hover:border-brown-dark transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
      >
        {products.map((item) => (
          <div
            key={item.id}
            className="shrink-0 w-[260px] sm:w-[280px] snap-start"
          >
            <ProductCard product={item} />
          </div>
        ))}
      </div>
    </section>
  )
}
