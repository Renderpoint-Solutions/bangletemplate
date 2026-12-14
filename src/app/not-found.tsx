import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="bg-cream min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-xl text-center border border-line-dark bg-cream-light p-10 md:p-14 shadow-card">
        <div className="text-[11px] uppercase tracking-[0.32em] font-semibold text-brown-soft mb-4">
          Error 404
        </div>
        <h1 className="font-cormorant text-display-md font-medium text-brown-dark mb-4">
          This Bangle Slipped Off the Wrist
        </h1>
        <p className="text-brown-soft text-sm md:text-base leading-relaxed mb-8">
          We looked everywhere—even under the velvet tray—but this page seems to
          have rolled away. Let&apos;s get you back to the shiny stuff.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/collection">Browse Collection</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
