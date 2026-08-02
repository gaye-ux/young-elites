import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function GET() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  })
  return NextResponse.json(media)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  if (!body.url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 })
  }

  const item = await prisma.media.create({
    data: {
      url: body.url,
      alt: body.alt || null,
    },
  })

  return NextResponse.json(item)
}