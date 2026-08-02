"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { toast } from "sonner"
import { Heart, BookOpen, Users, Sparkles } from "lucide-react"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  interests: z.string().min(10, "Please tell us about your interests"),
  message: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

export default function GetInvolvedPage() {
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  async function onSubmit(data: FormData) {
    setSubmitting(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, subject: "Volunteer Interest" }),
      })
      if (res.ok) {
        toast.success("Thank you! We'll be in touch soon.")
        reset()
      } else {
        toast.error("Something went wrong. Please try again.")
      }
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const opportunities = [
    {
      icon: BookOpen,
      title: "Teaching & Tutoring",
      description: "Help with free study classes and educational programs.",
    },
    {
      icon: Heart,
      title: "Community Service",
      description: "Participate in clean-up campaigns and public health initiatives.",
    },
    {
      icon: Users,
      title: "Event Organization",
      description: "Help organize quiz competitions, talent shows, and cultural events.",
    },
    {
      icon: Sparkles,
      title: "Creative Arts",
      description: "Share your talents in music, drama, dance, and visual arts.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Get Involved</h1>
      <p className="text-muted-foreground mb-12 max-w-2xl">
        Join us in making a difference in Nyanga Bantang Ward. There are many ways to contribute.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {opportunities.map((opp) => (
          <Card key={opp.title}>
            <CardContent className="p-6 text-center">
              <opp.icon className="h-10 w-10 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold mb-2">{opp.title}</h3>
              <p className="text-sm text-muted-foreground">{opp.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Volunteer Registration</CardTitle>
            <CardDescription>
              Fill out the form below and we&apos;ll reach out with opportunities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input id="name" {...register("name")} />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" {...register("email")} />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" {...register("phone")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interests">Areas of Interest *</Label>
                <Textarea
                  id="interests"
                  placeholder="Tell us what you're interested in and how you'd like to help..."
                  {...register("interests")}
                />
                {errors.interests && <p className="text-sm text-destructive">{errors.interests.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Additional Message</Label>
                <Textarea id="message" {...register("message")} />
              </div>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Application"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
