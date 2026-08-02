import { NextResponse } from "next/server"
import { put } from "@vercel/blob"
import { writeFile, mkdir } from "fs/promises"
import path from "path"
import { auth } from "@/lib/auth"

export const runtime = "nodejs"
export const maxDuration = 60

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const formData = await request.formData()
  const file = formData.get("file") as File | null

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 })
  }

  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Only image files are allowed" }, { status: 400 })
  }

  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "Image must be 5MB or smaller" }, { status: 400 })
  }

  // Prefer Vercel Blob when a token is configured.
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blob = await put(`uploads/${Date.now()}-${file.name.replace(/\s+/g, "-")}`, file, {
        access: "public",
        contentType: file.type,
      })
      return NextResponse.json({ url: blob.url })
    } catch (err) {
      console.error("Vercel Blob upload failed:", err)
      return NextResponse.json(
        { error: `Upload failed: ${err instanceof Error ? err.message : "unknown error"}` },
        { status: 500 }
      )
    }
  }

  // Local fallback (development) — saves into public/uploads.
  try {
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const uploadDir = path.join(process.cwd(), "public", "uploads")
    await mkdir(uploadDir, { recursive: true })
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`
    await writeFile(path.join(uploadDir, filename), buffer)

    return NextResponse.json({ url: `/uploads/${filename}` })
  } catch (err) {
    console.error("Local upload failed:", err)
    return NextResponse.json(
      { error: `Upload failed: ${err instanceof Error ? err.message : String(err)}` },
      { status: 500 }
    )
  }
}
