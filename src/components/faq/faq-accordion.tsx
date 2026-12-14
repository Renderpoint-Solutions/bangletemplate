"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface FaqItem {
  question: string
  answer: string
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={item.question}
            className="border border-line-light bg-cream-light transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-cormorant text-xl font-medium text-brown-dark">
                {item.question}
              </span>
              <ChevronDown
                size={18}
                className={cn(
                  "shrink-0 text-brown-soft transition-transform duration-300",
                  isOpen && "rotate-180 text-brown-dark"
                )}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-6 text-sm text-brown-soft leading-relaxed border-t border-line-light/50 pt-4">
                {item.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
