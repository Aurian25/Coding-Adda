import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Clock, Eye } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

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

interface VideoCardProps {
  video: Video
}

export function VideoCard({ video }: VideoCardProps) {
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
    <Link href={`/video/${video.id}`} className="block">
      <Card className="overflow-hidden hover:bg-accent/30 transition-all duration-300 group border-border/50 cursor-pointer">
        <div className="relative">
          <Image
            src={video.thumbnail || "/placeholder.svg"}
            alt={video.title}
            width={350}
            height={200}
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <Play className="mr-2 h-5 w-5" />
              Watch Now
            </Button>
          </div>
          <div className="absolute top-3 right-3">
            <Badge className={getDifficultyColor(video.difficulty)}>{video.difficulty}</Badge>
          </div>
          <div className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {video.duration}
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {video.title}
          </h3>
          <p className="text-muted-foreground mb-3">{video.channel}</p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {video.views}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {video.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  )
}
