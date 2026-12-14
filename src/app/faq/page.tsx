import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FaqAccordion, type FaqItem } from "@/components/faq/faq-accordion"

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Valayal Aura glass bangles, sizing, care, custom orders, and WhatsApp checkout.",
}

const faqs: FaqItem[] = [
  {
    question: "How do I find my glass bangle size?",
    answer:
      "Measure the widest part of your closed hand (across the knuckles) or measure the inner diameter of a bangle that fits you comfortably. Standard Indian sizes are 2.2 (2.125 in), 2.4 (2.25 in), 2.6 (2.375 in), and 2.8 (2.5 in). You can mention your size in the bag note when ordering.",
  },
  {
    question: "How does ordering via WhatsApp work?",
    answer:
      "Add your favourite bangles, colours, and quantities to your Bag. Click 'Order via WhatsApp' in the bag drawer and your entire selection is formatted into a ready-to-send message. Our team confirms availability, sizing, and shipping details directly on WhatsApp.",
  },
  {
    question: "Can I request custom colour combinations or bridal sets?",
    answer:
      "Yes! Many of our pieces are available Made to Order. Reach out on WhatsApp or use the enquiry form on our Contact page with your outfit photo or preferred shades, and we will curate a matching stack for you.",
  },
  {
    question: "How should I care for and store glass bangles?",
    answer:
      "Store your glass bangles in a padded box or wrapped in soft tissue away from moisture and direct perfumes. Put them on after applying lotions or hairspray, and avoid hard knocks against surfaces.",
  },
  {
    question: "How do you pack glass bangles for shipping?",
    answer:
      "Each set is individually cushioned in protective sleeves and rigid outer boxes to ensure your glass bangles arrive safely.",
  },
]

export default function FaqPage() {
  return (
    <div className="bg-cream min-h-screen py-20 md:py-28">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-14">
          <div className="text-[11px] tracking-[0.32em] uppercase font-semibold text-brown-soft mb-4">
            Help & Care
          </div>
          <h1 className="font-cormorant text-display-lg font-medium text-brown-dark mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-brown-soft text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Everything you need to know about bangle sizing, WhatsApp ordering,
            custom sets, and caring for your glass bangles.
          </p>
        </div>

        <FaqAccordion items={faqs} />

        <div className="mt-14 text-center border border-line-light bg-cream-light p-8">
          <p className="font-cormorant text-2xl text-brown-dark mb-2">
            Still have a question?
          </p>
          <p className="text-sm text-brown-soft mb-6">
            We&apos;re happy to help with sizing or custom colour matching.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/collection">Browse Collection</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
