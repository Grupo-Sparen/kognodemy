import Link from "next/link"
import { CourseCard } from "@/components/course-card"
import { LeadMagnet } from "@/components/lead-magnet"
import { BarChart3, MessageSquareQuote, ShieldCheck, Award, Headphones, ArrowRight } from "lucide-react"
import { NEXT_GROUP_DATE } from "@/lib/promo"

const courses = [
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

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section with Background Image */}
        <div className="relative mb-12 rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Business Intelligence y análisis de datos"
            className="w-full h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-pink-900/80 flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-4xl font-bold mb-4">Nuestros Cursos de Business Intelligence</h1>
              <p className="text-xl max-w-3xl mx-auto">
                Desarrolla habilidades de alta demanda en el mercado laboral con nuestros cursos especializados en Power
                BI
              </p>
            </div>
          </div>
        </div>

        {/* Guía de decisión: ¿Cuál es para ti? */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">¿Cuál es para ti?</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link
              href="/course/1"
              className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg border border-transparent hover:border-purple-200 transition-all"
            >
              <BarChart3 className="h-8 w-8 text-purple-600 mb-3" />
              <p className="text-gray-500 text-sm mb-1">Si quieres dominar el análisis de datos</p>
              <p className="text-lg font-bold text-gray-900 flex items-center">
                → Power BI
                <ArrowRight className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </p>
            </Link>
            <Link
              href="/course/2"
              className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg border border-transparent hover:border-purple-200 transition-all"
            >
              <MessageSquareQuote className="h-8 w-8 text-pink-600 mb-3" />
              <p className="text-gray-500 text-sm mb-1">Si quieres comunicar insights con impacto</p>
              <p className="text-lg font-bold text-gray-900 flex items-center">
                → Data Storytelling
                <ArrowRight className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </p>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-10 text-sm text-gray-600">
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-green-600" />
            Pago seguro
          </span>
          <span className="flex items-center gap-2">
            <Award className="h-5 w-5 text-purple-600" />
            Certificado oficial
          </span>
          <span className="flex items-center gap-2">
            <Headphones className="h-5 w-5 text-pink-600" />
            Soporte post-curso
          </span>
        </div>

        {/* Lead magnet para quienes aún no están listos para comprar */}
        <div className="mt-16 max-w-5xl mx-auto">
          <LeadMagnet />
        </div>
      </div>
    </div>
  )
}
