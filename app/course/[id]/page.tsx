import { CourseDetails } from "@/components/course-details"
import { EnrollmentCard } from "@/components/enrollment-card"
import { CourseContent } from "@/components/course-content"
import { InstructorProfile } from "@/components/instructor-profile"
import { CourseReviews } from "@/components/course-reviews"

// Mock data - in a real app, this would come from an API
const coursesData = {
  1: {
    id: 1,
    title: "Analítica de Datos con Power BI",
    description:
      "Domina el análisis de datos empresariales con Power BI. Aprende a crear dashboards interactivos y reportes profesionales que impulsen la toma de decisiones en tu organización.",
    longDescription:
      "Este curso intensivo te llevará desde los conceptos básicos hasta técnicas avanzadas de análisis de datos con Power BI. Aprenderás a conectar múltiples fuentes de datos, crear modelos de datos eficientes, y desarrollar visualizaciones impactantes que comuniquen insights de manera efectiva.",
    duration: "24 horas",
    level: "Intermedio",
    price: 299,
    originalPrice: 399,
    image: "/images/business-intelligence-hero.webp",
    features: [
      "Casos prácticos reales",
      "Certificado a nombre de la nación",
      "90% práctico",
      "Metodología Learning by Doing",
      "Acceso de por vida",
      "Soporte 24/7",
    ],
    instructor: {
      name: "Ana García",
      title: "Senior Business Intelligence Analyst",
      experience: "8+ años",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
      bio: "Especialista en Business Intelligence con más de 8 años de experiencia en empresas Fortune 500. Certificada en Power BI y apasionada por enseñar.",
      rating: 4.9,
      students: 1250,
    },
    rating: 4.8,
    students: 156,
    reviews: 45,
    modules: [
      {
        title: "Introducción a Power BI",
        duration: "3 horas",
        lessons: ["Conceptos básicos", "Instalación y configuración", "Interfaz de usuario"],
      },
      {
        title: "Conexión y Transformación de Datos",
        duration: "6 horas",
        lessons: ["Fuentes de datos", "Power Query", "Modelado de datos"],
      },
      {
        title: "Visualizaciones Avanzadas",
        duration: "8 horas",
        lessons: ["Gráficos interactivos", "Dashboards profesionales", "Mejores prácticas"],
      },
      {
        title: "DAX y Medidas Calculadas",
        duration: "5 horas",
        lessons: ["Introducción a DAX", "Funciones avanzadas", "Optimización"],
      },
      {
        title: "Proyecto Final",
        duration: "2 horas",
        lessons: ["Caso práctico integral", "Presentación", "Feedback"],
      },
    ],
  },
  2: {
    id: 2,
    title: "Data Storytelling con Power BI",
    description:
      "Aprende a contar historias convincentes con tus datos. Transforma información compleja en narrativas visuales impactantes que generen acción y resultados en tu organización.",
    longDescription:
      "Este curso avanzado te enseñará las técnicas profesionales de storytelling aplicadas al análisis de datos. Dominarás el arte de crear presentaciones ejecutivas, dashboards narrativos y reportes que no solo informen, sino que inspiren decisiones estratégicas en tu organización.",
    duration: "24 horas",
    level: "Avanzado",
    price: 349,
    originalPrice: 449,
    image: "/placeholder.svg?height=400&width=600",
    features: [
      "Técnicas de narrativa visual",
      "Certificado a nombre de la nación",
      "Diseño de dashboards efectivos",
      "Presentaciones ejecutivas",
      "Casos de estudio reales",
      "Soporte personalizado",
    ],
    instructor: {
      name: "Carlos Mendoza",
      title: "Data Storytelling Expert & Senior Consultant",
      experience: "6+ años",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bio: "Experto en visualización de datos y storytelling con más de 6 años de experiencia. Ha trabajado con empresas líderes ayudándolas a comunicar insights de manera efectiva y generar impacto real en sus organizaciones.",
      rating: 4.9,
      students: 890,
    },
    rating: 4.9,
    students: 89,
    reviews: 32,
    modules: [
      {
        title: "Fundamentos del Data Storytelling",
        duration: "4 horas",
        lessons: ["Principios de narrativa", "Psicología de la comunicación", "Estructura de historias con datos"],
      },
      {
        title: "Diseño Visual Efectivo",
        duration: "6 horas",
        lessons: ["Teoría del color", "Tipografía para datos", "Jerarquía visual", "Principios de diseño"],
      },
      {
        title: "Construcción de Narrativas",
        duration: "5 horas",
        lessons: ["Identificación de insights", "Creación de storylines", "Técnicas de persuasión"],
      },
      {
        title: "Dashboards Narrativos",
        duration: "6 horas",
        lessons: ["Diseño centrado en el usuario", "Flujo de información", "Interactividad estratégica"],
      },
      {
        title: "Presentaciones Ejecutivas",
        duration: "3 horas",
        lessons: ["Técnicas de presentación", "Manejo de audiencias", "Q&A efectivo", "Proyecto final"],
      },
    ],
  },
}

export default function CoursePage({ params }: { params: { id: string } }) {
  const courseId = Number.parseInt(params.id)
  const courseData = coursesData[courseId as keyof typeof coursesData]

  // If course not found, you could redirect to 404 or show error
  if (!courseData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Curso no encontrado</h1>
          <p className="text-gray-600">El curso que buscas no existe o ha sido removido.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <CourseDetails course={courseData} />

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <CourseContent modules={courseData.modules} />
            <InstructorProfile instructor={courseData.instructor} />
            <CourseReviews courseId={courseData.id} rating={courseData.rating} reviewCount={courseData.reviews} />
          </div>

          <div className="lg:col-span-1">
            <EnrollmentCard course={courseData} />
          </div>
        </div>
      </div>
    </div>
  )
}
