"use client"

import { Button } from "@/components/ui/button"
import { Play, Star, Users, Video } from "lucide-react"

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="hero" className="py-20 px-4">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6">
            Welcome to <span className="text-primary">The Coding Adda</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Your ultimate destination for curated programming tutorials from YouTube and other platforms. From beginner
            basics to advanced concepts, all in one place by AurianWay.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-lg px-8"
              onClick={() => scrollToSection("videos")}
            >
              <Play className="mr-2 h-5 w-5" />
              Start Learning
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-transparent"
              onClick={() => scrollToSection("categories")}
            >
              Browse Categories
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="flex flex-col items-center gap-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <Video className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-muted-foreground">Video Tutorials</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl font-bold">50K+</div>
              <div className="text-muted-foreground">Active Learners</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl font-bold">4.9</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
