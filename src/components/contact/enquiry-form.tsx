"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

interface EnquiryFormProps {
  whatsappNumber: string
  brandName: string
}

interface FormErrors {
  name?: string
  phone?: string
  message?: string
}

export function EnquiryForm({ whatsappNumber, brandName }: EnquiryFormProps) {
  const router = useRouter()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [bangleSize, setBangleSize] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters)."
    }
    const digits = phone.replace(/\D/g, "")
    if (!digits || digits.length < 10 || digits.length > 15) {
      next.phone = "Please enter a valid 10–15 digit phone or WhatsApp number."
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message =
        "Please share a brief message (at least 10 characters) about the bangles or colours you're looking for."
    }
    return next
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)

    const lines = [
      `Hi ${brandName}, I have an enquiry:`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ]
    if (bangleSize.trim()) {
      lines.push(`Bangle Size: ${bangleSize.trim()}`)
    }
    lines.push(`Message: ${message.trim()}`)

    const encoded = encodeURIComponent(lines.join("\n"))
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    )

    setSubmitted(true)
    setIsSubmitting(false)
    router.push("/thank-you")
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-cream-light border border-line-light p-8 md:p-10 shadow-card text-left space-y-5 max-w-2xl mx-auto mt-12"
    >
      <div className="text-center mb-4">
        <h2 className="font-cormorant text-2xl font-semibold text-brown-dark">
          Send a Custom Enquiry
        </h2>
        <p className="text-xs text-brown-soft mt-1">
          Fill in your details and we&apos;ll pre-fill your WhatsApp enquiry.
        </p>
      </div>

      {submitted && (
        <div
          role="status"
          className="p-3 bg-[#567a5b]/10 border border-[#567a5b] text-[#567a5b] text-xs"
        >
          Enquiry prepared! Redirecting you to confirmation...
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-[10px] uppercase tracking-widest text-brown-soft mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
            }}
            placeholder="e.g. Ananya"
            aria-invalid={Boolean(errors.name)}
            className="w-full px-3 py-2.5 text-sm bg-cream border border-line-light focus:outline-none focus:border-brown text-brown-dark"
          />
          {errors.name && (
            <p className="text-xs text-red-800 mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-[10px] uppercase tracking-widest text-brown-soft mb-1.5"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              if (errors.phone)
                setErrors((prev) => ({ ...prev, phone: undefined }))
            }}
            placeholder="e.g. 9876543210"
            aria-invalid={Boolean(errors.phone)}
            className="w-full px-3 py-2.5 text-sm bg-cream border border-line-light focus:outline-none focus:border-brown text-brown-dark"
          />
          {errors.phone && (
            <p className="text-xs text-red-800 mt-1">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-size"
          className="block text-[10px] uppercase tracking-widest text-brown-soft mb-1.5"
        >
          Bangle Size (Optional)
        </label>
        <input
          id="enquiry-size"
          type="text"
          value={bangleSize}
          onChange={(e) => setBangleSize(e.target.value)}
          placeholder="e.g. 2.4 or 2.6"
          className="w-full px-3 py-2.5 text-sm bg-cream border border-line-light focus:outline-none focus:border-brown text-brown-dark"
        />
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-[10px] uppercase tracking-widest text-brown-soft mb-1.5"
        >
          Message / Colour Preference *
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value)
            if (errors.message)
              setErrors((prev) => ({ ...prev, message: undefined }))
          }}
          placeholder="Tell us about the occasion, colours, or quantity you need..."
          aria-invalid={Boolean(errors.message)}
          className="w-full px-3 py-2.5 text-sm bg-cream border border-line-light focus:outline-none focus:border-brown text-brown-dark"
        />
        {errors.message && (
          <p className="text-xs text-red-800 mt-1">{errors.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 gap-2 text-xs uppercase tracking-widest"
      >
        <MessageCircle size={16} />
        {isSubmitting ? "Preparing Enquiry..." : "Send Enquiry via WhatsApp"}
      </Button>
    </form>
  )
}
