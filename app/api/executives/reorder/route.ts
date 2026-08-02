import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function PUT(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const items = body.items as { id: string; order: number }[]

  for (const item of items) {
    await prisma.executive.update({
      where: { id: item.id },
      data: { order: item.order },
    })
  }

  return NextResponse.json({ success: true })
}