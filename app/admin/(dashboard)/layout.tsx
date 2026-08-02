import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import AdminNav from "@/components/admin-nav"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user) redirect("/admin/login")

  return (
    <div className="min-h-screen flex">
      <AdminNav user={session.user} />
      <div className="flex-1 p-8 overflow-auto">
        {children}
      </div>
    </div>
  )
}
