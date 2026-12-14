"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="bg-cream min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-xl text-center border border-line-dark bg-cream-light p-10 md:p-14 shadow-card">
        <div className="text-[11px] uppercase tracking-[0.32em] font-semibold text-brown-soft mb-4">
          Error 500
        </div>
        <h1 className="font-cormorant text-display-md font-medium text-brown-dark mb-4">
          A Little Clink in the Craft
        </h1>
        <p className="text-brown-soft text-sm md:text-base leading-relaxed mb-8">
          Something unexpected tangled our silk threads. Don&apos;t worry—nothing
          was actually broken. Give it another try or head back home.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => reset()}>Try Again</Button>
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
