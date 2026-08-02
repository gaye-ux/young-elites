"use client"

import { useCallback, useRef, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { UploadCloud, Camera, X, Loader2, ImagePlus, RefreshCw } from "lucide-react"
import { toast } from "sonner"

interface ImageUploadProps {
  value?: string | null
  onChange: (url: string) => void
  label?: string
  aspect?: "square" | "wide"
}

export default function ImageUpload({
  value,
  onChange,
  label = "Upload image",
  aspect = "square",
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) {
        toast.error("Please choose an image file (JPG, PNG, WebP, etc.)")
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image must be 5MB or smaller")
        return
      }

      setUploading(true)
      try {
        const formData = new FormData()
        formData.append("file", file)
        const res = await fetch("/api/upload", { method: "POST", body: formData })
        if (!res.ok) {
          const data = await res.json().catch(() => ({}))
          throw new Error(data.error || "Upload failed")
        }
        const data = await res.json()
        onChange(data.url)
        toast.success("Image uploaded")
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Upload failed")
      } finally {
        setUploading(false)
      }
    },
    [onChange]
  )

  const openCamera = () => {
    const attr = document.createElement("input")
    attr.type = "file"
    attr.accept = "image/*"
    attr.capture = "environment"
    attr.onchange = (e: Event) => {
      const target = e.target as HTMLInputElement
      const file = target.files?.[0]
      if (file) handleFile(file)
    }
    attr.click()
  }

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handleFile(file)
          e.target.value = ""
        }}
      />

      {value ? (
        <div
          className={`group relative w-full overflow-hidden rounded-xl border bg-muted ${
            aspect === "wide"
              ? "aspect-video sm:max-w-xl"
              : "aspect-square sm:max-w-xs"
          }`}
        >
          <Image
            src={value}
            alt="Uploaded image preview"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                <Loader2 className="h-4 w-4 animate-spin text-white" />
                <span className="text-sm text-white">Uploading...</span>
              </div>
            </div>
          )}
          <div className="absolute inset-0 flex items-end justify-start gap-2 bg-gradient-to-t from-black/70 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Replace
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => onChange("")}
              disabled={uploading}
            >
              <X className="mr-2 h-4 w-4" />
              Remove
            </Button>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          aria-label={label}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") inputRef.current?.click()
          }}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            const file = e.dataTransfer.files?.[0]
            if (file) handleFile(file)
          }}
          className={`relative flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
            aspect === "square" ? "h-36 sm:h-40" : "h-40 sm:h-48"
          } ${
            dragging
              ? "border-primary bg-primary/10"
              : "border-muted-foreground/25 hover:border-primary/60 hover:bg-muted/50"
          }`}
        >
          {uploading ? (
            <>
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm font-medium">Uploading...</p>
            </>
          ) : (
            <>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                <ImagePlus className="h-7 w-7 text-primary" />
              </div>
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-muted-foreground">
                Drag &amp; drop or tap to browse
              </p>
            </>
          )}

          <div className="absolute bottom-3 right-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                if (dragging) return
                openCamera()
              }}
              disabled={uploading}
              className="flex items-center gap-1.5 rounded-full border bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground"
            >
              <Camera className="h-3.5 w-3.5" />
              Camera
            </button>
          </div>
        </div>
      )}
    </div>
  )
}