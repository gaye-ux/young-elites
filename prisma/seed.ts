import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import bcrypt from "bcryptjs"
import dotenv from "dotenv"

dotenv.config()

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10)

  await prisma.user.upsert({
    where: { email: "admin@youngelites.org" },
    update: {},
    create: {
      email: "admin@youngelites.org",
      name: "Admin",
      password: hashedPassword,
      role: "admin",
    },
  })

  const executives = [
    { name: "Ngai Tunkara", position: "President", order: 0 },
    { name: "Mot Gai", position: "Vice President", order: 1 },
  ]

  for (const exec of executives) {
    const existing = await prisma.executive.findFirst({
      where: { name: exec.name },
    })
    if (!existing) {
      await prisma.executive.create({ data: exec })
    }
  }

  const configs = [
    { key: "siteName", value: "Young Elites of Nyanga Bantang Ward" },
    {
      key: "siteDescription",
      value:
        "A youth-led volunteer organisation dedicated to community development in Nyanga Bantang Ward, Niani District, Central River Region North, The Gambia.",
    },
    { key: "contactEmail", value: "info@youngelites.org" },
    {
      key: "location",
      value: "Nyanga Bantang Ward, Niani District, CRR North, The Gambia",
    },
  ]

  for (const config of configs) {
    await prisma.siteConfig.upsert({
      where: { key: config.key },
      update: {},
      create: config,
    })
  }

  console.log("Seed completed successfully")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })