import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us",
}

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">About Us</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            To empower youth in Nyanga Bantang Ward through quality education, creative expression, and community service, fostering a generation of responsible leaders committed to social cohesion and sustainable development.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
          <p className="text-muted-foreground leading-relaxed">
            A united, educated, and self-reliant community where young people are active drivers of positive change and agents of sustainable development.
          </p>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Education", description: "We believe in the transformative power of quality education and lifelong learning." },
            { title: "Unity", description: "We promote social cohesion, cultural tolerance, and community solidarity." },
            { title: "Service", description: "We are committed to selfless service and positive community impact." },
            { title: "Creativity", description: "We nurture creative talent and innovative thinking among youth." },
            { title: "Integrity", description: "We uphold transparency, accountability, and ethical conduct." },
            { title: "Sustainability", description: "We work towards lasting, meaningful change in our community." },
          ].map((value) => (
            <div key={value.title} className="border rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Our History</h2>
        <p className="text-muted-foreground leading-relaxed">
          Young Elites of Nyanga Bantang Ward was founded by a group of passionate young volunteers from the Niani District, Central River Region (CRR) North of The Gambia. Recognising the need for youth-led community development initiatives, the organisation was established to address key challenges in education, social cohesion, and environmental hygiene. Since its inception, Young Elites has grown into a respected community organisation, organising free study classes, quiz competitions, talent shows, and community clean-up campaigns that have positively impacted hundreds of young people in the region.
        </p>
      </div>
    </div>
  )
}
