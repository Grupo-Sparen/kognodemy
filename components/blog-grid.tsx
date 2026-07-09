import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowRight } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "10 Mejores Prácticas para Dashboards en Power BI",
    excerpt: "Aprende a crear dashboards efectivos que comuniquen insights de manera clara y profesional.",
    image: "/placeholder.svg?height=200&width=300",
    category: "Power BI",
    author: "Ana García",
    date: "2024-01-10",
    readTime: "5 min",
  },
  {
    id: 2,
    title: "Cómo el Data Storytelling Transformó mi Carrera",
    excerpt: "Historia real de un estudiante que logró un aumento del 40% en su salario después de nuestro curso.",
    image: "/placeholder.svg?height=200&width=300",
    category: "Casos de Éxito",
    author: "Carlos Mendoza",
    date: "2024-01-08",
    readTime: "7 min",
  },
  {
    id: 3,
    title: "Tendencias en Business Intelligence para 2024",
    excerpt: "Las tecnologías y metodologías que están definiendo el futuro del análisis de datos.",
    image: "/placeholder.svg?height=200&width=300",
    category: "Tendencias",
    author: "María Rodriguez",
    date: "2024-01-05",
    readTime: "6 min",
  },
  {
    id: 4,
    title: "DAX vs SQL: ¿Cuándo usar cada uno?",
    excerpt: "Guía completa para entender las diferencias y casos de uso de DAX y SQL en análisis de datos.",
    image: "/placeholder.svg?height=200&width=300",
    category: "Técnico",
    author: "Ana García",
    date: "2024-01-03",
    readTime: "8 min",
  },
]

export function BlogGrid() {
  return (
    <div className="space-y-8">
      <div className="grid gap-8">
        {blogPosts.map((post) => (
          <Card key={post.id} className="group hover:shadow-lg transition-all duration-300">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-48 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                />
              </div>

              <div className="md:w-2/3">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span className="text-sm text-gray-500">{post.readTime} lectura</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {post.title}
                  </h2>
                </CardHeader>

                <CardContent>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(post.date).toLocaleDateString("es-ES")}
                      </div>
                    </div>

                    <Link
                      href={`/blog/${post.id}`}
                      className="flex items-center text-purple-600 hover:text-purple-700 font-medium text-sm"
                    >
                      Leer más
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
