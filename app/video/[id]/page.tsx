"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ExternalLink, Share2, Bookmark } from "lucide-react"
import { useRouter } from "next/navigation"

// This would typically come from a database or API
const getVideoById = (id: string) => {
  const videos = [
    {
      id: "1",
      title: "Complete React Tutorial for Beginners",
      channel: "Code with Mosh",
      duration: "2:45:30",
      views: "1.2M views",
      embedUrl: "https://www.youtube.com/embed/SqcY0GlETPk",
      difficulty: "Beginner",
      tags: ["React", "JavaScript", "Frontend"],
      description:
        "Learn React from scratch in this comprehensive tutorial. Perfect for beginners who want to master modern web development.",
      originalUrl: "https://www.youtube.com/watch?v=SqcY0GlETPk",
    },
    {
      id: "2",
      title: "Python Full Course - Learn Python in 12 Hours",
      channel: "Programming with Mosh",
      duration: "12:15:45",
      views: "2.8M views",
      embedUrl: "https://www.youtube.com/embed/_uQrJ0TkZlc",
      difficulty: "Beginner",
      tags: ["Python", "Programming", "Backend"],
      description: "Complete Python programming course covering all fundamentals and advanced concepts.",
      originalUrl: "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
    },
    {
      id: "7",
      title: "Python Programming Tutorial - Complete Course",
      channel: "freeCodeCamp.org",
      duration: "4:26:52",
      views: "15M views",
      embedUrl: "https://www.youtube.com/embed/rfscVS0vtbw",
      difficulty: "Beginner",
      tags: ["Python", "Programming Languages", "Beginner"],
      description:
        "Learn Python programming from scratch with this comprehensive tutorial covering variables, data types, functions, and more.",
      originalUrl: "https://www.youtube.com/watch?v=rfscVS0vtbw",
    },
    {
      id: "8",
      title: "JavaScript Full Course for Beginners",
      channel: "Bro Code",
      duration: "8:05:13",
      views: "3.2M views",
      embedUrl: "https://www.youtube.com/embed/lfmg-EJ8gm4",
      difficulty: "Beginner",
      tags: ["JavaScript", "Programming Languages", "Web Development"],
      description:
        "Complete JavaScript course for beginners covering ES6+, DOM manipulation, and modern JavaScript features.",
      originalUrl: "https://www.youtube.com/watch?v=lfmg-EJ8gm4",
    },
    {
      id: "9",
      title: "Java Programming for Beginners - Full Course",
      channel: "Coding with John",
      duration: "9:33:20",
      views: "2.1M views",
      embedUrl: "https://www.youtube.com/embed/grEKMHGYyns",
      difficulty: "Beginner",
      tags: ["Java", "Programming Languages", "Object-Oriented"],
      description:
        "Learn Java programming from basics to advanced concepts including OOP, data structures, and algorithms.",
      originalUrl: "https://www.youtube.com/watch?v=grEKMHGYyns",
    },
    {
      id: "10",
      title: "C++ Programming Course - Beginner to Advanced",
      channel: "freeCodeCamp.org",
      duration: "31:29:59",
      views: "4.8M views",
      embedUrl: "https://www.youtube.com/embed/8jLOx1hD3_o",
      difficulty: "Intermediate",
      tags: ["C++", "Programming Languages", "Systems Programming"],
      description:
        "Comprehensive C++ programming course covering object-oriented programming, memory management, and advanced features.",
      originalUrl: "https://www.youtube.com/watch?v=8jLOx1hD3_o",
    },
    {
      id: "11",
      title: "Go Programming Language Tutorial",
      channel: "TechWorld with Nana",
      duration: "3:28:26",
      views: "1.5M views",
      embedUrl: "https://www.youtube.com/embed/yyUHQIec83I",
      difficulty: "Intermediate",
      tags: ["Go", "Programming Languages", "Backend"],
      description:
        "Learn Go programming language from scratch including goroutines, channels, and building web applications.",
      originalUrl: "https://www.youtube.com/watch?v=yyUHQIec83I",
    },
    {
      id: "12",
      title: "Rust Programming Course for Beginners",
      channel: "freeCodeCamp.org",
      duration: "5:37:47",
      views: "890K views",
      embedUrl: "https://www.youtube.com/embed/zF34dRivLOw",
      difficulty: "Advanced",
      tags: ["Rust", "Programming Languages", "Systems Programming"],
      description:
        "Learn Rust programming language focusing on memory safety, performance, and systems programming concepts.",
      originalUrl: "https://www.youtube.com/watch?v=zF34dRivLOw",
    },
  ]
  return videos.find((v) => v.id === id)
}

export default function VideoPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const video = getVideoById(params.id)

  if (!video) {
    return <div>Video not found</div>
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "beginner":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "intermediate":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      case "advanced":
        return "bg-red-500/10 text-red-400 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Videos
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div className="aspect-video">
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  className="w-full h-full"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              </div>
            </Card>

            <div className="mt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold mb-2">{video.title}</h1>
                  <p className="text-muted-foreground">
                    {video.channel} • {video.views}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <Badge className={getDifficultyColor(video.difficulty)}>{video.difficulty}</Badge>
                {video.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <Card className="p-6">
                <h3 className="font-semibold mb-3">About this video</h3>
                <p className="text-muted-foreground mb-4">{video.description}</p>
                <Button variant="outline" asChild>
                  <a href={video.originalUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Watch on Original Platform
                  </a>
                </Button>
              </Card>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Video Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration:</span>
                  <span>{video.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Channel:</span>
                  <span>{video.channel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Views:</span>
                  <span>{video.views}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Level:</span>
                  <span>{video.difficulty}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Related Topics</h3>
              <div className="space-y-2">
                {video.tags.map((tag) => (
                  <Button key={tag} variant="ghost" className="w-full justify-start">
                    {tag}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
