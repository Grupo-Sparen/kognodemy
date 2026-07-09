import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"

const relatedPosts = [
  {
    id: 2,
    title: "Cómo el Data Storytelling Transformó mi Carrera",
    excerpt: "Historia real de un estudiante que logró un aumento del 40% en su salario.",
    image: "/placeholder.svg?height=150&width=200",
    category: "Casos de Éxito",
    date: "2024-01-08",
    readTime: "7 min",
  },
  {
    id: 3,
    title: "Tendencias en Business Intelligence para 2024",
    excerpt: "Las tecnologías que están definiendo el futuro del análisis de datos.",
    image: "/placeholder.svg?height=150&width=200",
    category: "Tendencias",
    date: "2024-01-05",
    readTime: "6 min",
  },
  {
    id: 4,
    title: "DAX vs SQL: ¿Cuándo usar cada uno?",
    excerpt: "Guía completa para entender las diferencias y casos de uso.",
    image: "/placeholder.svg?height=150&width=200",
    category: "Técnico",
    date: "2024-01-03",
    readTime: "8 min",
  },
]

interface RelatedPostsProps {
  currentPostId: number
}

export function RelatedPosts({ currentPostId }: RelatedPostsProps) {
  const filteredPosts = relatedPosts.filter((post) => post.id !== currentPostId)

  return (
    <Card className="mt-12">
      <CardHeader>
        <CardTitle>Artículos Relacionados</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {filteredPosts.slice(0, 3).map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} className="block group">
              <div className="flex space-x-4">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-20 h-16 object-cover rounded group-hover:opacity-80 transition-opacity"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <Badge variant="outline" className="text-xs">
                      {post.category}
                    </Badge>
                  </div>
                  <h3 className="font-medium text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(post.date).toLocaleDateString("es-ES")}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
