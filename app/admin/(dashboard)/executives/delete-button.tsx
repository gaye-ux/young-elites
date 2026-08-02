"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter()

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this executive?")) return

    const res = await fetch(`/api/executives/${id}`, { method: "DELETE" })
    if (res.ok) {
      toast.success("Executive deleted")
      router.refresh()
    } else {
      toast.error("Failed to delete executive")
    }
  }

  return (
    <Button variant="ghost" size="icon" onClick={handleDelete}>
      <Trash2 className="h-4 w-4 text-destructive" />
    </Button>
  )
}
