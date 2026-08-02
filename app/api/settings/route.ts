import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function GET() {
  const configs = await prisma.siteConfig.findMany()
  const settings: Record<string, string> = {}
  for (const c of configs) {
    settings[c.key] = c.value
  }
  return NextResponse.json(settings)
}

export async function PUT(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  for (const [key, value] of Object.entries(body)) {
    await prisma.siteConfig.upsert({
      where: { key },
      update: { value: value as string },
      create: { key, value: value as string },
    })
  }

  return NextResponse.json({ success: true })
}