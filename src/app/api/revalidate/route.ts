import { revalidatePath } from "next/cache"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (secret) {
    const provided = req.nextUrl.searchParams.get("secret")
    if (provided !== secret) {
      return NextResponse.json({ message: "Invalid secret" }, { status: 401 })
    }
  }

  revalidatePath("/", "layout")
  return NextResponse.json({ revalidated: true, now: Date.now() })
}
