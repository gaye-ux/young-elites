import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { slugify } from "@/lib/utils"

export async function GET() {
  const events = await prisma.event.findMany({
    orderBy: { date: "desc" },
  })
  return NextResponse.json(events)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const slug = slugify(body.title)

  const event = await prisma.event.create({
    data: {
      title: body.title,
      slug,
      description: body.description,
      date: new Date(body.date),
      location: body.location || null,
      image: body.image || null,
      published: body.published || false,
    },
  })

  return NextResponse.json(event)
}