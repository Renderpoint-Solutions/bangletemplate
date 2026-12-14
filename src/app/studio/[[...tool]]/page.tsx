"use client"

import { NextStudio } from "next-sanity/studio"
import config from "../../../../sanity.config"
import { isSanityConfigured } from "@/sanity/env"

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-8 bg-cream text-brown">
        <div className="max-w-lg border border-line-dark bg-cream-light p-8 space-y-4">
          <h1 className="font-cormorant text-3xl text-brown-dark">
            Sanity CMS Not Configured Yet
          </h1>
          <p className="text-sm leading-relaxed text-brown-soft">
            Add <code className="px-1.5 py-0.5 bg-cream border border-line-light">NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
            <code className="px-1.5 py-0.5 bg-cream border border-line-light">NEXT_PUBLIC_SANITY_DATASET</code> to your{" "}
            <code className="px-1.5 py-0.5 bg-cream border border-line-light">.env.local</code> file, then restart the dev server to open Sanity Studio here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen w-screen overflow-hidden">
      <NextStudio config={config} />
    </div>
  )
}
