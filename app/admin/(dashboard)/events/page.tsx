import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import { Plus, Edit } from "lucide-react"
import DeleteButton from "./delete-button"

export default async function AdminEventsPage() {
  const events = await prisma.event.findMany({ orderBy: { date: "desc" } })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Events</h1>
        <Button asChild>
          <Link href="/admin/events/new"><Plus className="h-4 w-4 mr-2" /> New Event</Link>
        </Button>
      </div>

      <div className="space-y-4">
        {events.map((event) => (
          <Card key={event.id}>
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold">{event.title}</h3>
                  <Badge variant={event.published ? "default" : "secondary"}>
                    {event.published ? "Published" : "Draft"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{formatDate(event.date)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" size="icon">
                  <Link href={`/admin/events/${event.id}/edit`}><Edit className="h-4 w-4" /></Link>
                </Button>
                <DeleteButton id={event.id} />
              </div>
            </CardContent>
          </Card>
        ))}
        {events.length === 0 && (
          <p className="text-muted-foreground text-center py-8">No events yet. Create your first event!</p>
        )}
      </div>
    </div>
  )
}
