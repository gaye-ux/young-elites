import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import EditExecutiveForm from "./edit-form"

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditExecutivePage({ params }: Props) {
  const { id } = await params
  const executive = await prisma.executive.findUnique({ where: { id } })
  if (!executive) notFound()

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Edit Executive</h1>
      <EditExecutiveForm executive={executive} />
    </div>
  )
}
