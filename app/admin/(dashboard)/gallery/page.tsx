import { prisma } from "@/lib/prisma"
import GalleryManager from "./gallery-manager"

export const dynamic = "force-dynamic"

export default async function AdminGalleryPage() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Gallery</h1>
      </div>
      <GalleryManager media={media} />
    </div>
  )
}