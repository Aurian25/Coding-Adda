import { VideoCard } from "@/components/video-card"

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

interface SearchResultsProps {
  query: string
  results: Video[]
}

export function SearchResults({ query, results }: SearchResultsProps) {
  if (!query) return null

  return (
    <section className="py-8 px-4">
      <div className="container mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Search Results for "{query}"</h2>
          <p className="text-muted-foreground">
            {results.length} {results.length === 1 ? "result" : "results"} found
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">No videos found matching your search.</p>
            <p className="text-muted-foreground">Try searching for different keywords or browse our categories.</p>
          </div>
        )}
      </div>
    </section>
  )
}
