import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, User, Clock, Share2, Bookmark } from "lucide-react"

interface BlogPostProps {
  post: {
    title: string
    content: string
    image: string
    category: string
    author: string
    date: string
    readTime: string
    tags: string[]
  }
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <article className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <Badge variant="secondary" className="text-sm">
          {post.category}
        </Badge>
        <h1 className="text-4xl font-bold text-gray-900 leading-tight">{post.title}</h1>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center">
              <User className="h-4 w-4 mr-2" />
              {post.author}
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              {new Date(post.date).toLocaleDateString("es-ES")}
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              {post.readTime} lectura
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Compartir
            </Button>
            <Button variant="outline" size="sm">
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="relative">
        <img
          src={post.image || "/placeholder.svg"}
          alt={post.title}
          className="w-full h-64 md:h-96 object-cover rounded-lg"
        />
      </div>

      {/* Content */}
      <Card>
        <CardContent className="p-8">
          <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
        </CardContent>
      </Card>

      {/* Tags */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag, index) => (
            <Badge key={index} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Author Bio */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <img
              src="/placeholder.svg?height=80&width=80"
              alt={post.author}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{post.author}</h3>
              <p className="text-purple-600 text-sm mb-2">Instructora Senior de Power BI</p>
              <p className="text-gray-600 text-sm">
                Especialista en Business Intelligence con más de 8 años de experiencia. Apasionada por enseñar y
                compartir conocimientos sobre análisis de datos.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </article>
  )
}
