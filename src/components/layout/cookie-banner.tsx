"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

const CONSENT_KEY = "valayal-aura-cookie-consent"

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY)
      if (!saved) {
        setVisible(true)
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      localStorage.setItem(CONSENT_KEY, choice)
    } catch {
      // Ignore storage errors
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-40 bg-cream-light border border-line-dark p-5 shadow-elegant"
    >
      <p className="font-cormorant text-lg font-medium text-brown-dark mb-1">
        Cookies & Local Storage
      </p>
      <p className="text-xs text-brown-soft leading-relaxed mb-4">
        We use browser storage to remember the bangles in your shopping bag and
        improve your browsing experience.
      </p>
      <div className="flex items-center gap-3">
        <Button
          size="sm"
          className="text-[10px] uppercase tracking-widest"
          onClick={() => handleChoice("accepted")}
        >
          Accept
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="text-[10px] uppercase tracking-widest"
          onClick={() => handleChoice("essential")}
        >
          Essential Only
        </Button>
      </div>
    </div>
  )
}
