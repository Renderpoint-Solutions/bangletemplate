"use client"

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAF6F0",
          color: "#3D2B1F",
          fontFamily: "Georgia, serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "520px",
            textAlign: "center",
            border: "1px solid #C8B6A6",
            backgroundColor: "#FFFDF9",
            padding: "40px 32px",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#7A6252",
              marginBottom: "12px",
            }}
          >
            Critical Error
          </p>
          <h1 style={{ fontSize: "32px", fontWeight: 500, margin: "0 0 12px" }}>
            The Jewellery Box Won&apos;t Open
          </h1>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.6,
              color: "#7A6252",
              marginBottom: "28px",
            }}
          >
            Our storefront hit a rare snag. Tap below to polish things up and
            reload.
          </p>
          <button
            onClick={() => reset()}
            style={{
              padding: "12px 28px",
              backgroundColor: "#3D2B1F",
              color: "#FFFDF9",
              border: "none",
              cursor: "pointer",
              fontSize: "12px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Reload Store
          </button>
        </div>
      </body>
    </html>
  )
}
