export default function CollectionLoading() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl py-12">
        <div className="text-center mb-12 space-y-3">
          <div className="h-3 w-40 bg-line-light/60 mx-auto animate-pulse" />
          <div className="h-10 w-64 bg-line-light/60 mx-auto animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="border border-line-light bg-cream-light p-4 space-y-4 animate-pulse"
            >
              <div className="aspect-[4/5] bg-line-light/40" />
              <div className="h-3 w-20 bg-line-light/60" />
              <div className="h-6 w-40 bg-line-light/60" />
              <div className="h-4 w-full bg-line-light/40" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
