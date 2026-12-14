"use client"

import { useEffect, useState } from "react"
import { WifiOff } from "lucide-react"

interface NetworkInformationLike {
  effectiveType?: string
  addEventListener?: (type: string, listener: () => void) => void
  removeEventListener?: (type: string, listener: () => void) => void
}

export function NetworkStatusBanner() {
  const [isOffline, setIsOffline] = useState(false)
  const [isSlow, setIsSlow] = useState(false)

  useEffect(() => {
    const updateStatus = () => {
      setIsOffline(!navigator.onLine)
      const conn = (
        navigator as Navigator & { connection?: NetworkInformationLike }
      ).connection
      if (conn?.effectiveType) {
        setIsSlow(
          conn.effectiveType === "slow-2g" || conn.effectiveType === "2g"
        )
      }
    }

    updateStatus()
    window.addEventListener("online", updateStatus)
    window.addEventListener("offline", updateStatus)

    const conn = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection
    conn?.addEventListener?.("change", updateStatus)

    return () => {
      window.removeEventListener("online", updateStatus)
      window.removeEventListener("offline", updateStatus)
      conn?.removeEventListener?.("change", updateStatus)
    }
  }, [])

  if (!isOffline && !isSlow) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-brown-dark text-cream-light text-xs py-2 px-4 text-center flex items-center justify-center gap-2"
    >
      <WifiOff size={14} />
      <span>
        {isOffline
          ? "You appear to be offline. Reconnect to load new items or send WhatsApp orders."
          : "Slow network detected — images and catalog updates may take a moment."}
      </span>
    </div>
  )
}
