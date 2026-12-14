import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  className?: string
  as?: "h1" | "h2"
}

export function SectionHeading({
  eyebrow,
  title,
  className,
  as = "h2",
}: SectionHeadingProps) {
  const HeadingTag = as

  return (
    <div className={cn("text-center mb-12", className)}>
      {eyebrow && (
        <div className="text-[11px] tracking-[0.32em] uppercase font-semibold text-brown-soft mb-3">
          {eyebrow}
        </div>
      )}
      <HeadingTag className="font-cormorant text-display-md font-medium text-brown-dark">
        {title}
      </HeadingTag>
      <div className="w-[90px] h-px bg-line mx-auto mt-6" />
    </div>
  )
}
