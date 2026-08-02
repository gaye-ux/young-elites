import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function GET() {
  const executives = await prisma.executive.findMany({
    orderBy: { order: "asc" },
  })
  return NextResponse.json(executives)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const executive = await prisma.executive.create({
    data: {
      name: body.name,
      position: body.position,
      bio: body.bio || null,
      photo: body.photo || null,
      order: body.order || 0,
    },
  })

  return NextResponse.json(executive)
}