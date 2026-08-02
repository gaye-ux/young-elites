import type { Metadata } from "next"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Gallery",
}

export default async function GalleryPage() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Gallery</h1>
      <p className="text-muted-foreground mb-12 max-w-2xl">
        Moments captured from our events and activities.
      </p>

      {media.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {media.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-lg border bg-muted"
            >
              <img
                src={item.url}
                alt={item.alt || "Gallery image"}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground">No photos yet. Check back soon!</p>
        </div>
      )}
    </div>
  )
}
