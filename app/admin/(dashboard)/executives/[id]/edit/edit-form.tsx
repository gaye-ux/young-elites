"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import ImageUpload from "@/components/image-upload"
import { toast } from "sonner"

const schema = z.object({
  name: z.string().min(2),
  position: z.string().min(2),
  bio: z.string().optional(),
  photo: z.string().optional(),
  order: z.number(),
})

type FormData = z.infer<typeof schema>

export default function EditExecutiveForm({ executive }: { executive: { id: string; name: string; position: string; bio: string | null; photo: string | null; order: number } }) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: executive.name,
      position: executive.position,
      bio: executive.bio || "",
      photo: executive.photo || "",
      order: executive.order,
    },
  })

  const photoUrl = watch("photo") || ""

  async function onSubmit(data: FormData) {
    setSubmitting(true)
    try {
      const res = await fetch(`/api/executives/${executive.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        toast.success("Executive updated")
        router.push("/admin/executives")
        router.refresh()
      } else {
        toast.error("Failed to update executive")
      }
    } catch {
      toast.error("Failed to update executive")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input id="name" {...register("name")} />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="position">Position *</Label>
            <Input id="position" {...register("position")} />
            {errors.position && <p className="text-sm text-destructive">{errors.position.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" rows={3} {...register("bio")} />
          </div>
          <div className="space-y-2">
            <Label>Photo</Label>
            <ImageUpload
              value={photoUrl}
              onChange={(url) => setValue("photo", url, { shouldValidate: true })}
              label="Upload photo"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="order">Display Order</Label>
              <Input id="order" type="number" {...register("order", { valueAsNumber: true })} />
          </div>
          <div className="flex gap-4">
            <Button type="submit" disabled={submitting}>{submitting ? "Updating..." : "Update Executive"}</Button>
            <Button type="button" variant="outline" onClick={() => router.push("/admin/executives")}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
