import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import EditEventForm from "./edit-form"

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditEventPage({ params }: Props) {
  const { id } = await params
  const event = await prisma.event.findUnique({ where: { id } })
  if (!event) notFound()

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Edit Event</h1>
      <EditEventForm event={event} />
    </div>
  )
}
