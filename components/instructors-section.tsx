import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, Award, Linkedin, CheckCircle2, BriefcaseBusiness } from "lucide-react"

// NOTA(negocio): reemplazar `company` y `linkedin` por datos reales y verificables de cada instructor.
const instructors = [
  {
    name: "Ana García",
    title: "Senior Business Intelligence Analyst",
    credential: "12 proyectos Power BI implementados",
    experience: "8+ años",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
    bio: "Especialista en Business Intelligence con más de 8 años de experiencia liderando proyectos de datos en empresas del sector financiero. Certificada en Power BI y apasionada por enseñar.",
    rating: 4.9,
    students: 1250,
    courses: 2,
    // Enfocado en el resultado para el estudiante
    teaches: ["Automatizar reportes", "Crear dashboards ejecutivos", "Presentar datos que venden"],
    linkedin: "#",
  },
  {
    name: "Carlos Mendoza",
    title: "Consultor en Data Storytelling",
    credential: "+85 dashboards ejecutivos entregados",
    experience: "6+ años",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    bio: "Experto en visualización de datos y storytelling. Ha trabajado con empresas líderes ayudándolas a comunicar insights de manera efectiva y a tomar mejores decisiones.",
    rating: 4.8,
    students: 890,
    courses: 1,
    teaches: ["Estructurar narrativas con datos", "Diseñar dashboards que convencen", "Presentaciones ejecutivas"],
    linkedin: "#",
  },
]

export function InstructorsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Conoce a Nuestros Instructores</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Profesionales en activo que aplican a diario lo que te enseñan
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {instructors.map((instructor, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="relative">
                    <img
                      src={instructor.image || "/placeholder.svg"}
                      alt={instructor.name}
                      className="w-32 h-32 rounded-full object-cover"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-2 rounded-full">
                      <Award className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center gap-2 justify-center md:justify-start">
                      <h3 className="text-2xl font-bold text-gray-900">{instructor.name}</h3>
                      {instructor.linkedin && instructor.linkedin !== "#" && (
                        <a
                          href={instructor.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-blue-600 transition-colors"
                          aria-label={`Perfil de LinkedIn de ${instructor.name}`}
                        >
                          <Linkedin className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                    <p className="text-purple-600 font-medium">{instructor.title}</p>
                    <p className="text-sm text-gray-500 mb-2">{instructor.credential}</p>

                    {/* Badge de diferenciación vs. competencia teórica */}
                    <Badge className="mb-3 bg-green-100 text-green-700 hover:bg-green-100">
                      <BriefcaseBusiness className="h-3 w-3 mr-1" />
                      Docente activo en el mercado
                    </Badge>

                    <p className="text-gray-600 mb-4">{instructor.bio}</p>

                    {/* Enfocado en el resultado: "Te enseño a..." */}
                    <div className="mb-4 text-left">
                      <p className="text-sm font-semibold text-gray-900 mb-2">Te enseño a:</p>
                      <ul className="space-y-1">
                        {instructor.teaches.map((item, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <CheckCircle2 className="h-4 w-4 mr-2 text-green-500 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="flex items-center justify-center mb-1">
                          <Star className="h-4 w-4 text-yellow-500 mr-1" />
                          <span className="font-bold text-gray-900">{instructor.rating}</span>
                        </div>
                        <p className="text-xs text-gray-500">Rating</p>
                      </div>
                      <div>
                        <div className="flex items-center justify-center mb-1">
                          <Users className="h-4 w-4 text-blue-500 mr-1" />
                          <span className="font-bold text-gray-900">{instructor.students}</span>
                        </div>
                        <p className="text-xs text-gray-500">Estudiantes</p>
                      </div>
                      <div>
                        <div className="flex items-center justify-center mb-1">
                          <Award className="h-4 w-4 text-green-500 mr-1" />
                          <span className="font-bold text-gray-900">{instructor.experience}</span>
                        </div>
                        <p className="text-xs text-gray-500">Experiencia</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
