import { prisma } from "@/lib/prisma"
import SettingsForm from "./settings-form"

export default async function AdminSettingsPage() {
  const configs = await prisma.siteConfig.findMany()
  const settings: Record<string, string> = {}
  for (const c of configs) {
    settings[c.key] = c.value
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Site Settings</h1>
      <SettingsForm initial={settings} />
    </div>
  )
}
