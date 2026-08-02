"use client"

import { useCallback, useRef, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { UploadCloud, Camera, X, Loader2 } from "lucide-react"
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

  return (
    <div className="space-y-2">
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
          className={`relative overflow-hidden rounded-lg border bg-muted ${
            aspect === "wide" ? "aspect-video" : "aspect-square"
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
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <Loader2 className="h-8 w-8 animate-spin text-white" />
            </div>
          )}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="absolute right-2 top-2"
            onClick={() => {
              onChange("")
            }}
            aria-label="Remove image"
          >
            <X className="h-4 w-4" />
          </Button>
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
          className={`flex aspect-square cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed text-center transition-colors ${
            dragging
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"
          } ${aspect === "wide" ? "aspect-video" : "aspect-square"}`}
        >
          {uploading ? (
            <>
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">Uploading...</p>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-primary">
                <UploadCloud className="h-8 w-8" />
              </div>
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-muted-foreground">Click, drop, or take a photo</p>
            </>
          )}
        </div>
      )}

      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          <UploadCloud className="mr-2 h-4 w-4" />
          {value ? "Replace" : "Choose file"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={uploading}
          onClick={() => {
            if (inputRef.current) {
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
          }}
        >
          <Camera className="mr-2 h-4 w-4" />
          Use camera
        </Button>
      </div>
    </div>
  )
}
