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
  title: z.string().min(3),
  description: z.string().min(10),
  date: z.string().min(1),
  location: z.string().optional(),
  image: z.string().optional(),
  published: z.boolean(),
})

type FormData = z.infer<typeof schema>

export default function EditEventForm({ event }: { event: { id: string; title: string; description: string; date: Date; location: string | null; image: string | null; published: boolean } }) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: event.title,
      description: event.description,
      date: new Date(event.date).toISOString().split("T")[0],
      location: event.location || "",
      image: event.image || "",
      published: event.published,
    },
  })

  const imageUrl = watch("image") || ""

  async function onSubmit(data: FormData) {
    setSubmitting(true)
    try {
      const res = await fetch(`/api/events/${event.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        toast.success("Event updated")
        router.push("/admin/events")
        router.refresh()
      } else {
        toast.error("Failed to update event")
      }
    } catch {
      toast.error("Failed to update event")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input id="title" {...register("title")} />
            {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea id="description" rows={5} {...register("description")} />
            {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Date *</Label>
            <Input id="date" type="date" {...register("date")} />
            {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" {...register("location")} />
          </div>
          <div className="space-y-2">
            <Label>Event Image</Label>
            <ImageUpload
              value={imageUrl}
              onChange={(url) => setValue("image", url, { shouldValidate: true })}
              label="Upload event image"
              aspect="wide"
            />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="published" {...register("published")} className="rounded border-input" />
            <Label htmlFor="published">Published</Label>
          </div>
          <div className="flex gap-4">
            <Button type="submit" disabled={submitting}>{submitting ? "Updating..." : "Update Event"}</Button>
            <Button type="button" variant="outline" onClick={() => router.push("/admin/events")}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
