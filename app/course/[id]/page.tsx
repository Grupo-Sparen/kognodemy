import { CourseDetails } from "@/components/course-details"
import { EnrollmentCard } from "@/components/enrollment-card"
import { CourseContent } from "@/components/course-content"
import { InstructorProfile } from "@/components/instructor-profile"
import { CourseReviews } from "@/components/course-reviews"
import { CONTENT_REVISION } from "@/lib/promo"

// Mock data - in a real app, this would come from an API
const coursesData = {
  1: {
    id: 1,
    title: "Domina Power BI con casos reales de empresas peruanas",
    description:
      "Domina el análisis de datos empresariales con Power BI. Aprende a crear dashboards interactivos y reportes profesionales que impulsen la toma de decisiones en tu organización.",
    longDescription:
      "Este curso intensivo te llevará desde los conceptos básicos hasta técnicas avanzadas de análisis de datos con Power BI. Aprenderás a conectar múltiples fuentes de datos, crear modelos de datos eficientes, y desarrollar visualizaciones impactantes que comuniquen insights de manera efectiva.",
    duration: "24 horas",
    level: "Intermedio",
    price: 280,
    originalPrice: 380,
    contentRevision: CONTENT_REVISION,
    caseStudy: "Análisis de ventas para un retail peruano",
    image: "/images/business-intelligence-hero.webp",
    features: [
      "Casos prácticos reales de empresas peruanas",
      "Certificado a nombre de la nación",
      "Mentoría 1:1 incluida",
      "90% práctico",
      "Acceso de por vida",
      "Soporte post-curso",
    ],
    instructor: {
      name: "Ana García",
      title: "Senior Business Intelligence Analyst",
      credential: "12 proyectos Power BI implementados",
      experience: "8+ años",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
      bio: "Especialista en Business Intelligence con más de 8 años de experiencia liderando proyectos de datos en empresas del sector financiero. Certificada en Power BI y apasionada por enseñar.",
      rating: 4.9,
      students: 1250,
      linkedin: "#",
    },
    rating: 4.8,
    students: 156,
    reviews: 45,
    modules: [
      {
        title: "Introducción a Power BI",
        duration: "3 horas",
        outcome: "Conectarás tus primeras fuentes de datos reales",
        lessons: ["Conceptos básicos", "Instalación y configuración", "Interfaz de usuario"],
      },
      {
        title: "Conexión y Transformación de Datos",
        duration: "6 horas",
        outcome: "Transformarás datos desordenados en información lista para analizar",
        lessons: ["Fuentes de datos", "Power Query", "Modelado de datos"],
      },
      {
        title: "Visualizaciones Avanzadas",
        duration: "8 horas",
        outcome: "Crearás un dashboard ejecutivo que impresione a tu jefe",
        lessons: ["Gráficos interactivos", "Dashboards profesionales", "Mejores prácticas"],
      },
      {
        title: "DAX y Medidas Calculadas",
        duration: "5 horas",
        outcome: "Automatizarás los cálculos y métricas clave de tu negocio",
        lessons: ["Introducción a DAX", "Funciones avanzadas", "Optimización"],
      },
      {
        title: "Proyecto Final",
        duration: "2 horas",
        outcome: "Resolverás un caso real de principio a fin, listo para tu portafolio",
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
    contentRevision: CONTENT_REVISION,
    caseStudy: "Reporte ejecutivo de resultados para gerencia",
    image: "/placeholder.svg?height=400&width=600",
    features: [
      "Técnicas de narrativa visual",
      "Certificado a nombre de la nación",
      "Diseño de dashboards efectivos",
      "Presentaciones ejecutivas",
      "Acceso de por vida",
      "Soporte post-curso",
    ],
    instructor: {
      name: "Carlos Mendoza",
      title: "Consultor en Data Storytelling",
      credential: "+85 dashboards ejecutivos entregados",
      experience: "6+ años",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      bio: "Experto en visualización de datos y storytelling con más de 6 años de experiencia. Ha trabajado con empresas líderes ayudándolas a comunicar insights de manera efectiva y generar impacto real en sus organizaciones.",
      rating: 4.9,
      students: 890,
      linkedin: "#",
    },
    rating: 4.9,
    students: 89,
    reviews: 32,
    modules: [
      {
        title: "Fundamentos del Data Storytelling",
        duration: "4 horas",
        outcome: "Estructurarás historias con datos que capten la atención",
        lessons: ["Principios de narrativa", "Psicología de la comunicación", "Estructura de historias con datos"],
      },
      {
        title: "Diseño Visual Efectivo",
        duration: "6 horas",
        outcome: "Diseñarás visualizaciones claras y persuasivas",
        lessons: ["Teoría del color", "Tipografía para datos", "Jerarquía visual", "Principios de diseño"],
      },
      {
        title: "Construcción de Narrativas",
        duration: "5 horas",
        outcome: "Convertirás insights en mensajes que impulsan decisiones",
        lessons: ["Identificación de insights", "Creación de storylines", "Técnicas de persuasión"],
      },
      {
        title: "Dashboards Narrativos",
        duration: "6 horas",
        outcome: "Construirás dashboards que guían al usuario hacia la acción",
        lessons: ["Diseño centrado en el usuario", "Flujo de información", "Interactividad estratégica"],
      },
      {
        title: "Presentaciones Ejecutivas",
        duration: "3 horas",
        outcome: "Presentarás ante gerencia con seguridad y claridad",
        lessons: ["Técnicas de presentación", "Manejo de audiencias", "Q&A efectivo", "Proyecto final"],
      },
    ],
  },
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const courseId = Number.parseInt(id)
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
            <CourseContent modules={courseData.modules} caseStudy={courseData.caseStudy} />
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
