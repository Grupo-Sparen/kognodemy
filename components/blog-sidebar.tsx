import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, TrendingUp } from "lucide-react"

const popularPosts = [
  {
    title: "Guía Completa de Power BI para Principiantes",
    date: "2023-12-20",
    views: "2.5k",
  },
  {
    title: "Errores Comunes en Visualización de Datos",
    date: "2023-12-18",
    views: "1.8k",
  },
  {
    title: "Cómo Conseguir tu Primer Trabajo en BI",
    date: "2023-12-15",
    views: "3.2k",
  },
]

const categories = [
  { name: "Power BI", count: 12 },
  { name: "Data Analytics", count: 8 },
  { name: "Casos de Éxito", count: 6 },
  { name: "Tendencias", count: 4 },
  { name: "Técnico", count: 10 },
]

const tags = [
  "Power BI",
  "DAX",
  "Visualización",
  "Dashboard",
  "SQL",
  "Excel",
  "Business Intelligence",
  "Data Science",
  "Analytics",
  "Reporting",
]

export function BlogSidebar() {
  return (
    <div className="space-y-6">
      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Buscar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-2">
            <Input placeholder="Buscar artículos..." />
            <Button size="sm">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Popular Posts */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Más Populares
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {popularPosts.map((post, index) => (
              <div key={index} className="border-b border-gray-200 pb-3 last:border-b-0">
                <h4 className="font-medium text-sm text-gray-900 hover:text-purple-600 cursor-pointer">{post.title}</h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500">{post.date}</span>
                  <span className="text-xs text-gray-500">{post.views} vistas</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Categorías</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {categories.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-700 hover:text-purple-600 cursor-pointer">{category.name}</span>
                <Badge variant="outline" className="text-xs">
                  {category.count}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tags */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Tags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Badge
                key={index}
                variant="outline"
                className="cursor-pointer hover:bg-purple-100 hover:border-purple-300"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Newsletter */}
      <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold mb-2">Newsletter</h3>
          <p className="text-sm mb-4">Recibe los mejores artículos directamente en tu email</p>
          <div className="space-y-2">
            <Input
              placeholder="Tu email"
              className="bg-white/20 border-white/30 text-white placeholder:text-purple-200"
            />
            <Button className="w-full bg-white text-purple-600 hover:bg-gray-100">Suscribirse</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
