import Link from "next/link"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { formatDate } from "@/lib/utils"

export const metadata = {
  title: "Young Elites of Nyanga Bantang Ward",
}

export default async function HomePage() {
  const events = await prisma.event.findMany({
    where: { published: true },
    orderBy: { date: "desc" },
    take: 3,
  })

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-24 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Young Elites of <br /> Nyanga Bantang Ward
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Youth-led volunteer organisation building a better future through education, community service, and cultural unity.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/get-involved">Get Involved</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/events">Our Events</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Young Elites of Nyanga Bantang Ward is a youth-led volunteer organisation based in the Niani District, Central River Region (CRR) North of The Gambia. We are committed to fostering quality education, social cohesion, environmental hygiene, and community development through volunteerism and youth empowerment.
            </p>
          </div>
        </div>
      </section>

      {/* Latest Events */}
      {events.length > 0 && (
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-10 text-center">Latest Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.map((event) => (
                <Link key={event.id} href={`/events/${event.slug}`}>
                  <Card className="h-full transition-shadow hover:shadow-md">
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-2">{formatDate(event.date)}</p>
                      <h3 className="font-semibold text-lg mb-2">{event.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-3">{event.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline">
                <Link href="/events">View All Events</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Impact */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "100+", label: "Youth Impacted" },
              { number: "50+", label: "Events Held" },
              { number: "7", label: "Focus Areas" },
              { number: "1", label: "Community" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-lg mb-8 opacity-90">Join us in building a stronger community.</p>
          <Button asChild variant="secondary" size="lg">
            <Link href="/get-involved">Join Us Today</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
