"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Database,
  Smartphone,
  Globe,
  Brain,
  Server,
  Palette,
  Shield,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  GitBranch,
  BarChart3,
  Layers,
  Code,
  Lock,
  Apple,
  Blocks,
  Zap,
  Settings,
  Cloud,
  Monitor,
  FileSpreadsheet,
  Terminal,
  Lightbulb,
  Cpu,
  Network,
} from "lucide-react"
import { VideoCard } from "@/components/video-card"

const categories = [
  {
    name: "Web Development",
    icon: Globe,
    color: "text-blue-400",
    subcategories: [
      {
        name: "Frontend",
        subtopics: ["HTML", "CSS", "JavaScript", "Angular"],
        videos: [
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
        ],
      },
      {
        name: "Backend",
        subtopics: ["JavaScript", "Python", "Go", "C#", "PHP", "Rust"],
        videos: [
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
        ],
      },
    ],
  },
  {
    name: "Next.js",
    icon: Code,
    color: "text-gray-400",
    videos: [],
  },
  {
    name: "DSA",
    icon: Cpu,
    color: "text-red-400",
    videos: [],
  },
  {
    name: "APIs",
    icon: Server,
    color: "text-green-400",
    videos: [],
  },
  {
    name: "Version Control",
    icon: GitBranch,
    color: "text-orange-400",
    subtopics: ["GIT", "GitHub", "GitBash", "GitLab"],
    videos: [],
  },
  {
    name: "Data Science",
    icon: BarChart3,
    color: "text-purple-400",
    videos: [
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
    ],
  },
  {
    name: "Database",
    icon: Database,
    color: "text-cyan-400",
    subtopics: ["SQL", "PostgreSQL", "SQLite", "MongoDB"],
    videos: [],
  },
  {
    name: "Android Development",
    icon: Smartphone,
    color: "text-green-500",
    subtopics: ["Kotlin", "Java"],
    videos: [],
  },
  {
    name: "DevOps",
    icon: Shield,
    color: "text-red-400",
    videos: [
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
    ],
  },
  {
    name: "Machine Learning",
    icon: Brain,
    color: "text-pink-400",
    videos: [],
  },
  {
    name: "Deep Learning",
    icon: Layers,
    color: "text-indigo-400",
    videos: [],
  },
  {
    name: "UI/UX Design",
    icon: Palette,
    color: "text-yellow-400",
    videos: [],
  },
  {
    name: "Cyber Security",
    icon: Lock,
    color: "text-red-500",
    videos: [],
  },
  {
    name: "iOS",
    icon: Apple,
    color: "text-gray-500",
    videos: [],
  },
  {
    name: "Blockchain",
    icon: Blocks,
    color: "text-amber-400",
    videos: [],
  },
  {
    name: "GenAI",
    icon: Zap,
    color: "text-violet-400",
    videos: [],
  },
  {
    name: "Programming Languages",
    icon: Code,
    color: "text-blue-500",
    subcategories: [
      {
        name: "Python",
        videos: [
          {
            id: "prog-1",
            title: "Python Programming Full Course - Beginner to Advanced",
            channel: "Programming with Mosh",
            duration: "6:14:07",
            views: "4.2M views",
            thumbnail: "/python-programming-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/_uQrJ0TkZlc",
            difficulty: "Beginner",
            tags: ["Python", "Programming", "Beginner"],
          },
        ],
      },
      {
        name: "JavaScript",
        videos: [
          {
            id: "prog-2",
            title: "JavaScript Full Course for Beginners",
            channel: "freeCodeCamp.org",
            duration: "3:26:41",
            views: "3.8M views",
            thumbnail: "/javascript-programming-course-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/PkZNo7MFNFg",
            difficulty: "Beginner",
            tags: ["JavaScript", "Web Development", "Programming"],
          },
        ],
      },
      {
        name: "Java",
        videos: [
          {
            id: "prog-3",
            title: "Java Programming for Beginners - Full Course",
            channel: "Coding with John",
            duration: "9:33:00",
            views: "2.1M views",
            thumbnail: "/java-programming-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/eIrMbAQSU34",
            difficulty: "Beginner",
            tags: ["Java", "Programming", "OOP"],
          },
        ],
      },
      {
        name: "C++",
        videos: [
          {
            id: "prog-4",
            title: "C++ Programming Course - Beginner to Advanced",
            channel: "freeCodeCamp.org",
            duration: "31:11:00",
            views: "1.9M views",
            thumbnail: "/c---programming-course-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/8jLOx1hD3_o",
            difficulty: "Intermediate",
            tags: ["C++", "Programming", "Systems Programming"],
          },
        ],
      },
      {
        name: "Go",
        videos: [
          {
            id: "prog-5",
            title: "Go Programming Language Tutorial - Golang for Beginners",
            channel: "TechWorld with Nana",
            duration: "3:28:26",
            views: "890K views",
            thumbnail: "/go-programming-language-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/yyUHQIec83I",
            difficulty: "Intermediate",
            tags: ["Go", "Golang", "Backend", "Programming"],
          },
        ],
      },
      {
        name: "Rust",
        videos: [
          {
            id: "prog-6",
            title: "Rust Programming Course for Beginners",
            channel: "freeCodeCamp.org",
            duration: "5:12:20",
            views: "650K views",
            thumbnail: "/rust-programming-language-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/zF34dRivLOw",
            difficulty: "Advanced",
            tags: ["Rust", "Systems Programming", "Memory Safety"],
          },
        ],
      },
      {
        name: "C",
        videos: [
          {
            id: "prog-7",
            title: "C Programming Tutorial for Beginners",
            channel: "freeCodeCamp.org",
            duration: "3:46:13",
            views: "2.3M views",
            thumbnail: "/c-programming-language-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/KJgsSFOSQv0",
            difficulty: "Beginner",
            tags: ["C", "Programming", "Systems Programming"],
          },
        ],
      },
      {
        name: "C#",
        videos: [
          {
            id: "prog-8",
            title: "C# Tutorial - Full Course for Beginners",
            channel: "freeCodeCamp.org",
            duration: "4:31:26",
            views: "1.7M views",
            thumbnail: "/letter-c-typography.png",
            embedUrl: "https://www.youtube.com/embed/GhQdlIFylQ8",
            difficulty: "Beginner",
            tags: ["C#", ".NET", "Programming", "Microsoft"],
          },
        ],
      },
      {
        name: "PHP",
        videos: [
          {
            id: "prog-9",
            title: "PHP Programming Language Tutorial - Full Course",
            channel: "freeCodeCamp.org",
            duration: "4:06:30",
            views: "1.2M views",
            thumbnail: "/php-programming-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/OK_JCtrrv-c",
            difficulty: "Beginner",
            tags: ["PHP", "Web Development", "Backend"],
          },
        ],
      },
      {
        name: "Ruby",
        videos: [
          {
            id: "prog-10",
            title: "Ruby Programming Language - Full Course",
            channel: "freeCodeCamp.org",
            duration: "4:02:30",
            views: "580K views",
            thumbnail: "/ruby-programming-language-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/t_ispmWmdjY",
            difficulty: "Beginner",
            tags: ["Ruby", "Programming", "Web Development"],
          },
        ],
      },
      {
        name: "Flutter",
        videos: [
          {
            id: "prog-11",
            title: "Flutter Course - Build Native Mobile Apps",
            channel: "Academind",
            duration: "37:28:00",
            views: "1.4M views",
            thumbnail: "/flutter-mobile-app-development-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/x0uinJvhNxI",
            difficulty: "Intermediate",
            tags: ["Flutter", "Dart", "Mobile Development", "Cross-platform"],
          },
        ],
      },
      {
        name: "R",
        videos: [
          {
            id: "prog-12",
            title: "R Programming Tutorial - Learn R for Data Science",
            channel: "freeCodeCamp.org",
            duration: "2:12:40",
            views: "720K views",
            thumbnail: "/r-programming-data-science-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/_V8eKsto3Ug",
            difficulty: "Intermediate",
            tags: ["R", "Data Science", "Statistics", "Programming"],
          },
        ],
      },
      {
        name: "Scala",
        videos: [
          {
            id: "prog-13",
            title: "Scala Programming Tutorial - Functional Programming",
            channel: "Derek Banas",
            duration: "2:45:15",
            views: "420K views",
            thumbnail: "/scala-functional-programming-tutorial-thumbnail.jpg",
            embedUrl: "https://www.youtube.com/embed/DzFt0YkZo8M",
            difficulty: "Advanced",
            tags: ["Scala", "Functional Programming", "JVM", "Programming"],
          },
        ],
      },
      {
        name: "Perl",
        videos: [],
      },
    ],
  },
  {
    name: "OOPs",
    icon: Settings,
    color: "text-teal-400",
    videos: [],
  },
  {
    name: "Network Security",
    icon: Network,
    color: "text-rose-400",
    videos: [],
  },
  {
    name: "Operating Systems",
    icon: Monitor,
    color: "text-slate-400",
    videos: [],
  },
  {
    name: "Cloud",
    icon: Cloud,
    color: "text-sky-400",
    subtopics: ["Azure", "AWS", "Google Cloud"],
    videos: [],
  },
  {
    name: "PowerBI",
    icon: BarChart3,
    color: "text-yellow-500",
    videos: [],
  },
  {
    name: "Excel",
    icon: FileSpreadsheet,
    color: "text-green-600",
    videos: [],
  },
  {
    name: "Linux",
    icon: Terminal,
    color: "text-orange-500",
    videos: [],
  },
  {
    name: "Ubuntu",
    icon: Terminal,
    color: "text-orange-600",
    videos: [],
  },
  {
    name: "Prompt Engineering",
    icon: Lightbulb,
    color: "text-amber-500",
    videos: [],
  },
]

export function Categories() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  const [expandedSubcategory, setExpandedSubcategory] = useState<string | null>(null)

  const toggleCategory = (categoryName: string) => {
    setExpandedCategory(expandedCategory === categoryName ? null : categoryName)
    setExpandedSubcategory(null) // Reset subcategory when changing main category
  }

  const toggleSubcategory = (subcategoryName: string) => {
    setExpandedSubcategory(expandedSubcategory === subcategoryName ? null : subcategoryName)
  }

  const getTotalVideoCount = (category: any) => {
    let count = category.videos?.length || 0
    if (category.subcategories) {
      category.subcategories.forEach((sub: any) => {
        count += sub.videos?.length || 0
      })
    }
    return count
  }

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore by Category</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find the perfect learning path for your coding journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            const isExpanded = expandedCategory === category.name
            const totalVideoCount = getTotalVideoCount(category)

            return (
              <div key={category.name} className="group">
                <Card
                  className="p-6 h-48 hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20 bg-card hover:bg-accent/30"
                  onClick={() => toggleCategory(category.name)}
                >
                  <div className="flex flex-col items-center text-center h-full justify-between">
                    <div className="flex flex-col items-center gap-3">
                      <div className="bg-secondary/50 p-4 rounded-xl group-hover:bg-primary/10 transition-colors">
                        <Icon className={`h-8 w-8 ${category.color}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1 text-balance">{category.name}</h3>
                        <p className="text-muted-foreground text-sm">
                          {totalVideoCount === 0
                            ? "Coming soon"
                            : `${totalVideoCount} video${totalVideoCount === 1 ? "" : "s"}`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-center">
                      {category.subcategories ||
                      category.subtopics ||
                      (category.videos && category.videos.length > 0) ? (
                        <div className="bg-secondary/30 px-3 py-1 rounded-full">
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        </div>
                      ) : (
                        <div className="bg-secondary/30 px-3 py-1 rounded-full">
                          <span className="text-xs text-muted-foreground">Soon</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>

                {isExpanded && (
                  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-background border border-border rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                      <div className="sticky top-0 bg-background border-b border-border p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="bg-secondary/50 p-3 rounded-full">
                            <Icon className={`h-6 w-6 ${category.color}`} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-xl">{category.name}</h3>
                            <p className="text-muted-foreground text-sm">
                              {totalVideoCount === 0
                                ? "Coming soon"
                                : `${totalVideoCount} video${totalVideoCount === 1 ? "" : "s"} available`}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => setExpandedCategory(null)}>
                          <ChevronUp className="h-5 w-5" />
                        </Button>
                      </div>

                      <div className="p-6">
                        {category.subcategories ? (
                          <div className="space-y-4">
                            {category.subcategories.map((subcategory) => {
                              const isSubExpanded = expandedSubcategory === subcategory.name
                              const subVideoCount = subcategory.videos?.length || 0

                              return (
                                <div
                                  key={subcategory.name}
                                  className="border border-border/30 rounded-lg overflow-hidden"
                                >
                                  <div
                                    className="p-4 hover:bg-accent/30 transition-colors cursor-pointer flex items-center justify-between"
                                    onClick={() => toggleSubcategory(subcategory.name)}
                                  >
                                    <div>
                                      <h4 className="font-medium text-base">{subcategory.name}</h4>
                                      <p className="text-sm text-muted-foreground">
                                        {subVideoCount === 0
                                          ? "Coming soon"
                                          : `${subVideoCount} video${subVideoCount === 1 ? "" : "s"} available`}
                                      </p>
                                    </div>
                                    <ChevronRight
                                      className={`h-4 w-4 text-muted-foreground transition-transform ${
                                        isSubExpanded ? "rotate-90" : ""
                                      }`}
                                    />
                                  </div>

                                  {isSubExpanded && (
                                    <div className="p-4 bg-background/50 border-t border-border/30">
                                      {subcategory.videos && subcategory.videos.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                          {subcategory.videos.map((video) => (
                                            <VideoCard key={video.id} video={video} />
                                          ))}
                                        </div>
                                      ) : (
                                        <div className="text-center py-6">
                                          <p className="text-muted-foreground text-sm">
                                            Videos for this subcategory are coming soon!
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        ) : (
                          <div className="space-y-6">
                            {category.videos && category.videos.length > 0 && (
                              <div>
                                <h4 className="font-medium text-lg mb-4">Available Videos</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                  {category.videos.map((video) => (
                                    <VideoCard key={video.id} video={video} />
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="text-center py-8">
                              <p className="text-muted-foreground">Videos for this category are coming soon!</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Categories
          </Button>
        </div>
      </div>
    </section>
  )
}
