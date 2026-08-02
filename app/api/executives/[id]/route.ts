import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const executive = await prisma.executive.findUnique({ where: { id } })
  if (!executive) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
  return NextResponse.json(executive)
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const body = await request.json()
  const executive = await prisma.executive.update({
    where: { id },
    data: {
      name: body.name,
      position: body.position,
      bio: body.bio,
      photo: body.photo,
      order: body.order,
    },
  })

  return NextResponse.json(executive)
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  await prisma.executive.delete({ where: { id } })
  return NextResponse.json({ success: true })
}