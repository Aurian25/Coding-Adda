"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { VideoGrid } from "@/components/video-grid"
import { Categories } from "@/components/categories"
import { Footer } from "@/components/footer"
import { SearchResults } from "@/components/search-results"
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

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Video[]>([])

  const handleSearch = (query: string, results: Video[]) => {
    setSearchQuery(query)
    setSearchResults(results)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleSearch} />
      <main>
        {searchQuery ? (
          <SearchResults query={searchQuery} results={searchResults} />
        ) : (
          <>
            <Hero />
            <section id="categories">
              <Categories />
            </section>
            <section id="videos">
              <VideoGrid />
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
