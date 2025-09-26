"use client"

import type React from "react"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useState } from "react"

interface Video {
  id: string
  title: string
  channel: string
  duration: string
  views: string
  thumbnail: string
  embedUrl: string
  difficulty: string
  tags: string[]
}

interface HeaderProps {
  onSearch: (query: string, results: Video[]) => void
}

export function Header({ onSearch }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const allVideos: Video[] = [
    {
      id: "1",
      title: "Complete React Tutorial for Beginners",
      channel: "Code with Mosh",
      duration: "2:45:30",
      views: "1.2M views",
      thumbnail: "/react-tutorial-thumbnail.png",
      embedUrl: "https://www.youtube.com/embed/SqcY0GlETPk",
      difficulty: "Beginner",
      tags: ["React", "JavaScript", "Frontend"],
    },
    {
      id: "2",
      title: "Python Full Course - Learn Python in 12 Hours",
      channel: "Programming with Mosh",
      duration: "12:15:45",
      views: "2.8M views",
      thumbnail: "/python-programming-course.jpg",
      embedUrl: "https://www.youtube.com/embed/_uQrJ0TkZlc",
      difficulty: "Beginner",
      tags: ["Python", "Programming", "Backend"],
    },
    {
      id: "3",
      title: "Node.js Crash Course",
      channel: "Traversy Media",
      duration: "1:30:20",
      views: "890K views",
      thumbnail: "/node-js-backend-development.jpg",
      embedUrl: "https://www.youtube.com/embed/fBNz5xF-Kx4",
      difficulty: "Intermediate",
      tags: ["Node.js", "JavaScript", "Backend"],
    },
    {
      id: "4",
      title: "CSS Grid Layout Crash Course",
      channel: "Web Dev Simplified",
      duration: "45:12",
      views: "650K views",
      thumbnail: "/css-grid-layout-tutorial.jpg",
      embedUrl: "https://www.youtube.com/embed/jV8B24rSN5o",
      difficulty: "Intermediate",
      tags: ["CSS", "Web Design", "Frontend"],
    },
    {
      id: "5",
      title: "Machine Learning Explained",
      channel: "StatQuest",
      duration: "3:20:15",
      views: "1.5M views",
      thumbnail: "/machine-learning-algorithms-explained.jpg",
      embedUrl: "https://www.youtube.com/embed/Gv9_4yMHFhI",
      difficulty: "Advanced",
      tags: ["Machine Learning", "Python", "Data Science"],
    },
    {
      id: "6",
      title: "Docker Tutorial for Beginners",
      channel: "TechWorld with Nana",
      duration: "2:10:30",
      views: "980K views",
      thumbnail: "/docker-containerization-tutorial.jpg",
      embedUrl: "https://www.youtube.com/embed/3c-iBn73dDE",
      difficulty: "Intermediate",
      tags: ["Docker", "DevOps", "Containers"],
    },
    {
      id: "7",
      title: "Python Programming Tutorial - Complete Course",
      channel: "freeCodeCamp.org",
      duration: "4:26:52",
      views: "15M views",
      thumbnail: "/python-programming-tutorial-thumbnail.jpg",
      embedUrl: "https://www.youtube.com/embed/rfscVS0vtbw",
      difficulty: "Beginner",
      tags: ["Python", "Programming Languages", "Beginner"],
    },
    {
      id: "8",
      title: "JavaScript Full Course for Beginners",
      channel: "Bro Code",
      duration: "8:05:13",
      views: "3.2M views",
      thumbnail: "/javascript-programming-course-thumbnail.jpg",
      embedUrl: "https://www.youtube.com/embed/lfmg-EJ8gm4",
      difficulty: "Beginner",
      tags: ["JavaScript", "Programming Languages", "Web Development"],
    },
    {
      id: "9",
      title: "Java Programming for Beginners - Full Course",
      channel: "Coding with John",
      duration: "9:33:20",
      views: "2.1M views",
      thumbnail: "/java-programming-tutorial-thumbnail.jpg",
      embedUrl: "https://www.youtube.com/embed/grEKMHGYyns",
      difficulty: "Beginner",
      tags: ["Java", "Programming Languages", "Object-Oriented"],
    },
    {
      id: "10",
      title: "C++ Programming Course - Beginner to Advanced",
      channel: "freeCodeCamp.org",
      duration: "31:29:59",
      views: "4.8M views",
      thumbnail: "/c---programming-course-thumbnail.jpg",
      embedUrl: "https://www.youtube.com/embed/8jLOx1hD3_o",
      difficulty: "Intermediate",
      tags: ["C++", "Programming Languages", "Systems Programming"],
    },
    {
      id: "11",
      title: "Go Programming Language Tutorial",
      channel: "TechWorld with Nana",
      duration: "3:28:26",
      views: "1.5M views",
      thumbnail: "/go-programming-language-tutorial-thumbnail.jpg",
      embedUrl: "https://www.youtube.com/embed/yyUHQIec83I",
      difficulty: "Intermediate",
      tags: ["Go", "Programming Languages", "Backend"],
    },
    {
      id: "12",
      title: "Rust Programming Course for Beginners",
      channel: "freeCodeCamp.org",
      duration: "5:37:47",
      views: "890K views",
      thumbnail: "/rust-programming-language-tutorial-thumbnail.jpg",
      embedUrl: "https://www.youtube.com/embed/zF34dRivLOw",
      difficulty: "Advanced",
      tags: ["Rust", "Programming Languages", "Systems Programming"],
    },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) {
      onSearch("", [])
      return
    }

    const results = allVideos.filter(
      (video) =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.channel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        video.difficulty.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    onSearch(searchQuery, results)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)

    if (!value.trim()) {
      onSearch("", [])
      return
    }

    const results = allVideos.filter(
      (video) =>
        video.title.toLowerCase().includes(value.toLowerCase()) ||
        video.channel.toLowerCase().includes(value.toLowerCase()) ||
        video.tags.some((tag) => tag.toLowerCase().includes(value.toLowerCase())) ||
        video.difficulty.toLowerCase().includes(value.toLowerCase()),
    )

    onSearch(value, results)
  }

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-center">
          <form onSubmit={handleSearch} className="relative w-full max-w-2xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tutorials, courses, topics..."
              className="pl-10 bg-background/50 text-lg py-3"
              value={searchQuery}
              onChange={handleInputChange}
            />
          </form>
        </div>
      </div>
    </header>
  )
}
