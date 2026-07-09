import { BlogPost } from "@/components/blog-post"
import { RelatedPosts } from "@/components/related-posts"
import { BlogSidebar } from "@/components/blog-sidebar"

// Mock data - in a real app, this would come from an API
const blogPostData = {
  id: 1,
  title: "10 Mejores Prácticas para Dashboards en Power BI",
  content: `
    <p>Los dashboards efectivos en Power BI son fundamentales para comunicar insights de manera clara y profesional. En este artículo, exploraremos las mejores prácticas que todo analista de datos debe conocer.</p>
    
    <h2>1. Diseño Limpio y Minimalista</h2>
    <p>Un dashboard efectivo debe ser fácil de leer y entender. Evita el desorden visual y enfócate en los elementos más importantes.</p>
    
    <h2>2. Jerarquía Visual Clara</h2>
    <p>Utiliza el tamaño, color y posición para guiar la atención del usuario hacia los insights más importantes.</p>
    
    <h2>3. Colores Consistentes</h2>
    <p>Mantén una paleta de colores coherente que refleje la identidad de tu organización y facilite la interpretación.</p>
    
    <h2>4. Filtros Intuitivos</h2>
    <p>Proporciona filtros que permitan a los usuarios explorar los datos de manera natural e intuitiva.</p>
    
    <h2>5. Storytelling con Datos</h2>
    <p>Organiza tus visualizaciones de manera que cuenten una historia coherente y guíen al usuario hacia conclusiones claras.</p>
  `,
  excerpt: "Aprende a crear dashboards efectivos que comuniquen insights de manera clara y profesional.",
  image: "/placeholder.svg?height=400&width=800",
  category: "Power BI",
  author: "Ana García",
  date: "2024-01-10",
  readTime: "5 min",
  tags: ["Power BI", "Dashboard", "Visualización", "Best Practices"],
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <BlogPost post={blogPostData} />
            <RelatedPosts currentPostId={Number.parseInt(params.id)} />
          </div>
          <div>
            <BlogSidebar />
          </div>
        </div>
      </div>
    </div>
  )
}
