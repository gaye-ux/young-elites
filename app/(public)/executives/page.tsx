import type { Metadata } from "next"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

export const metadata: Metadata = {
  title: "Executives",
}

export default async function ExecutivesPage() {
  const executives = await prisma.executive.findMany({
    orderBy: { order: "asc" },
  })

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Our Executives</h1>
      <p className="text-muted-foreground mb-12 max-w-2xl">
        Meet the dedicated team leading Young Elites of Nyanga Bantang Ward.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {executives.map((exec) => (
          <Card key={exec.id}>
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 mb-2">
                {exec.photo ? (
                  <AvatarImage src={exec.photo} alt={exec.name} />
                ) : null}
                <AvatarFallback className="text-2xl">
                  {exec.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <CardTitle>{exec.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{exec.position}</p>
            </CardHeader>
            {exec.bio && (
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">{exec.bio}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
