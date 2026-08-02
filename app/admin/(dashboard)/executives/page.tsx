import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Edit } from "lucide-react"
import DeleteButton from "./delete-button"

export default async function AdminExecutivesPage() {
  const executives = await prisma.executive.findMany({ orderBy: { order: "asc" } })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Executives</h1>
        <Button asChild>
          <Link href="/admin/executives/new"><Plus className="h-4 w-4 mr-2" /> New Executive</Link>
        </Button>
      </div>

      <div className="space-y-4">
        {executives.map((exec, index) => (
          <Card key={exec.id}>
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground text-sm w-6">{index + 1}.</span>
                <div>
                  <h3 className="font-semibold">{exec.name}</h3>
                  <p className="text-sm text-muted-foreground">{exec.position}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" size="icon">
                  <Link href={`/admin/executives/${exec.id}/edit`}><Edit className="h-4 w-4" /></Link>
                </Button>
                <DeleteButton id={exec.id} />
              </div>
            </CardContent>
          </Card>
        ))}
        {executives.length === 0 && (
          <p className="text-muted-foreground text-center py-8">No executives yet.</p>
        )}
      </div>
    </div>
  )
}
