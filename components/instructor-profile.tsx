import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, Award, Linkedin, BriefcaseBusiness } from "lucide-react"

interface InstructorProfileProps {
  instructor: {
    name: string
    title: string
    credential?: string
    experience: string
    image: string
    bio: string
    rating: number
    students: number
    linkedin?: string
  }
}

export function InstructorProfile({ instructor }: InstructorProfileProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tu Instructor</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="relative">
            <img
              src={instructor.image || "/placeholder.svg"}
              alt={instructor.name}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-1 rounded-full">
              <Award className="h-3 w-3" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <h3 className="text-xl font-bold text-gray-900">{instructor.name}</h3>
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
            {instructor.credential && <p className="text-sm text-gray-500 mb-2">{instructor.credential}</p>}

            {/* Diferenciación vs. competencia teórica */}
            <Badge className="mb-3 bg-green-100 text-green-700 hover:bg-green-100">
              <BriefcaseBusiness className="h-3 w-3 mr-1" />
              Docente activo en el mercado
            </Badge>

            <p className="text-gray-600 mb-4">{instructor.bio}</p>

            <div className="flex gap-4 justify-center md:justify-start text-sm">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span className="font-medium">{instructor.rating}</span>
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 text-blue-500 mr-1" />
                <span className="font-medium">{instructor.students} estudiantes</span>
              </div>
              <Badge variant="secondary">{instructor.experience} experiencia</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
