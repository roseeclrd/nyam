"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log("Subscribing:", email)
    setEmail("")
  }

  return (
    <section className="py-20 bg-card">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
          <Mail className="w-8 h-8 text-primary" />
        </div>
        <p className="text-muted-foreground text-sm uppercase tracking-widest mb-4">
          Keep up with our news and events
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
          Get news and updates in your inbox
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Subscribe and get our latest conservation news, project updates, articles and more in your inbox once a month.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 h-12"
            required
          />
          <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  )
}
