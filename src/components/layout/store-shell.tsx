"use client"

import { usePathname } from "next/navigation"
import Header from "@/components/layout/header"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { CookieBanner } from "@/components/layout/cookie-banner"
import { NetworkStatusBanner } from "@/components/layout/network-status-banner"

interface StoreShellProps {
  children: React.ReactNode
  footer: React.ReactNode
  whatsappNumber: string
  brandName: string
}

export function StoreShell({
  children,
  footer,
  whatsappNumber,
  brandName,
}: StoreShellProps) {
  const pathname = usePathname()
  const isStudio = pathname?.startsWith("/studio")

  if (isStudio) {
    return <>{children}</>
  }

  return (
    <>
      <div className="relative min-h-screen flex flex-col mx-2 my-2 border border-line-dark overflow-x-hidden">
        {/* Decorative Corner Borders */}
        <div className="absolute top-2 left-2 w-10 h-10 border-t border-l border-line pointer-events-none z-10" />
        <div className="absolute bottom-2 right-2 w-10 h-10 border-b border-r border-line pointer-events-none z-10" />

        <NetworkStatusBanner />
        <Header />
        <main className="flex-grow flex flex-col">{children}</main>
        {footer}
      </div>
      <CartDrawer whatsappNumber={whatsappNumber} brandName={brandName} />
      <CookieBanner />
    </>
  )
}
