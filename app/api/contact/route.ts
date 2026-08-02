import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const body = await request.json()
  const { name, email, subject, message } = body

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    )
  }

  // In production, you would send an email here
  console.log("Contact form submission:", { name, email, subject, message })

  return NextResponse.json({
    success: true,
    message: "Message received successfully",
  })
}