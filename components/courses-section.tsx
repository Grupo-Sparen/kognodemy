import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CourseCard } from "@/components/course-card"
import { NEXT_GROUP_DATE } from "@/lib/promo"

const featuredCourses = [
  {
    id: 1,
    title: "Analítica de Datos con Power BI",
    description:
      "Domina el análisis de datos empresariales con Power BI. Aprende a crear dashboards interactivos y reportes profesionales.",
    benefit: "Automatiza reportes en 4 semanas",
    duration: "24 horas",
    level: "Intermedio",
    price: 280,
    image: "/images/business-intelligence-hero.webp",
    features: [
      "Casos prácticos reales de empresas peruanas",
      "Certificado a nombre de la nación",
      "Mentoría 1:1 incluida",
      "90% práctico",
    ],
    instructor: "Ana García",
    rating: 4.8,
    students: 156,
    nextGroup: NEXT_GROUP_DATE,
    popular: true,
  },
  {
    id: 2,
    title: "Data Storytelling con Power BI",
    description:
      "Aprende a contar historias convincentes con tus datos. Transforma información compleja en narrativas visuales impactantes.",
    benefit: "Comunica insights que generen acción",
    duration: "24 horas",
    level: "Avanzado",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    features: [
      "Técnicas de narrativa visual",
      "Diseño de dashboards efectivos",
      "Presentaciones ejecutivas",
      "Casos de estudio reales",
    ],
    instructor: "Carlos Mendoza",
    rating: 4.9,
    students: 89,
    nextGroup: NEXT_GROUP_DATE,
  },
]

export function CoursesSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
      <div className="container mx-auto px-4">
        {/* Section Header with Background Image */}
        <div className="relative mb-16 rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Equipo trabajando con análisis de datos"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-pink-900/80 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Cursos Destacados</h2>
              <p className="text-xl max-w-3xl mx-auto">
                Cursos especializados en Business Intelligence diseñados para impulsar tu carrera profesional
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            asChild
          >
            <Link href="/courses">Ver Todos los Cursos</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
