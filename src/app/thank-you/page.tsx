import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Thank you for reaching out to Valayal Aura. We will get back to you shortly.",
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <div className="bg-cream min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-xl text-center border border-line-dark bg-cream-light p-10 md:p-14 shadow-card">
        <CheckCircle2
          size={40}
          className="text-[#567a5b] mx-auto mb-5"
          strokeWidth={1.5}
        />
        <div className="text-[11px] uppercase tracking-[0.32em] font-semibold text-brown-soft mb-3">
          Enquiry Received
        </div>
        <h1 className="font-cormorant text-display-md font-medium text-brown-dark mb-4">
          Thank You for Reaching Out
        </h1>
        <p className="text-brown-soft text-sm md:text-base leading-relaxed mb-8">
          We&apos;ve received your enquiry and opened WhatsApp so you can share
          any outfit photos or extra details directly with our team. We&apos;ll
          respond as soon as possible.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/collection">Continue Browsing</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
