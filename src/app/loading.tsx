export default function Loading() {
  return (
    <div className="bg-cream min-h-[60vh] flex items-center justify-center px-6 py-20">
      <div className="text-center space-y-4">
        <div className="w-10 h-10 border-2 border-line-dark border-t-brown-dark rounded-full animate-spin mx-auto" />
        <p className="text-xs uppercase tracking-[0.25em] text-brown-soft">
          Polishing the collection...
        </p>
      </div>
    </div>
  )
}
