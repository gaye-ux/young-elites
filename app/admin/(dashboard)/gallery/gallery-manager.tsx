"use client"

import { useState } from "react"
import Image from "next/image"
import ImageUpload from "@/components/image-upload"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { Trash2, Plus, Loader2 } from "lucide-react"

type MediaItem = { id: string; url: string; alt: string | null }

export default function GalleryManager({ media }: { media: MediaItem[] }) {
  const [items, setItems] = useState<MediaItem[]>(media)
  const [url, setUrl] = useState("")
  const [alt, setAlt] = useState("")
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    if (!url) {
      toast.error("Upload an image first")
      return
    }
    setSaving(true)
    try {
      const res = await fetch("/api/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, alt: alt || null }),
      })
      if (!res.ok) throw new Error("Failed to add image")
      const created = await res.json()
      setItems((prev) => [created, ...prev])
      setUrl("")
      setAlt("")
      toast.success("Image added to gallery")
    } catch {
      toast.error("Failed to add image")
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this image from the gallery?")) return
    const res = await fetch(`/api/media/${id}`, { method: "DELETE" })
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== id))
      toast.success("Image removed")
    } else {
      toast.error("Failed to remove image")
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-lg border p-5 space-y-4">
        <h2 className="font-semibold text-lg">Add Image</h2>
        <div>
          <Label>Image</Label>
          <ImageUpload value={url} onChange={setUrl} label="Upload gallery image" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="alt">Caption / Alt text</Label>
          <Input id="alt" value={alt} onChange={(e) => setAlt(e.target.value)} />
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Add to Gallery
        </Button>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.id} className="group relative aspect-square overflow-hidden rounded-lg border bg-muted">
              <Image
                src={item.url}
                alt={item.alt || "Gallery image"}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-2 top-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                onClick={() => handleDelete(item.id)}
                aria-label="Remove image"
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-center py-8">No photos yet. Add your first one above!</p>
      )}
    </div>
  )
}