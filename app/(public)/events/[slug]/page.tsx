import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, ArrowLeft } from "lucide-react"
import { formatDate } from "@/lib/utils"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const event = await prisma.event.findUnique({ where: { slug } })
  if (!event) return { title: "Event Not Found" }
  return { title: event.title }
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params
  const event = await prisma.event.findUnique({ where: { slug } })
  if (!event) notFound()

  const isUpcoming = new Date(event.date) >= new Date()

  return (
    <div className="container mx-auto px-4 py-16">
      <Button asChild variant="ghost" className="mb-8">
        <Link href="/events"><ArrowLeft className="h-4 w-4 mr-2" /> Back to Events</Link>
      </Button>

      <div className="max-w-3xl mx-auto">
        <Badge variant={isUpcoming ? "default" : "secondary"} className="mb-4">
          {isUpcoming ? "Upcoming" : "Past"}
        </Badge>
        <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
        
        <div className="flex flex-wrap gap-4 text-muted-foreground mb-8">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {formatDate(event.date)}
          </div>
          {event.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {event.location}
            </div>
          )}
        </div>

        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-64 md:h-96 object-cover rounded-lg mb-8"
          />
        )}

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p className="text-lg leading-relaxed whitespace-pre-wrap">{event.description}</p>
        </div>
      </div>
    </div>
  )
}
