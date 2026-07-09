import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star, Award, Play, CheckCircle2, RefreshCw } from "lucide-react"

interface CourseDetailsProps {
  course: {
    title: string
    description: string
    longDescription: string
    duration: string
    level: string
    price: number
    originalPrice?: number
    contentRevision?: string
    image: string
    rating: number
    students: number
    reviews: number
  }
}

const trustBadges = ["Certificado oficial", "90% práctico", "Acceso de por vida"]

export function CourseDetails({ course }: CourseDetailsProps) {
  return (
    <div className="relative bg-gradient-to-r from-purple-900 to-pink-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-yellow-500 text-black">Curso Destacado</Badge>
                {course.contentRevision && (
                  <Badge className="bg-white/15 text-white hover:bg-white/15">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Contenido revisado: {course.contentRevision}
                  </Badge>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">{course.title}</h1>
              <p className="text-xl text-purple-100">{course.description}</p>
              <p className="text-purple-200">{course.longDescription}</p>
            </div>

            {/* Trust badges inmediatos */}
            <div className="flex flex-wrap gap-4">
              {trustBadges.map((badge) => (
                <span key={badge} className="flex items-center text-sm font-medium">
                  <CheckCircle2 className="h-4 w-4 mr-1.5 text-green-400" />
                  {badge}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-yellow-400" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center">
                <Award className="h-4 w-4 mr-2 text-yellow-400" />
                <span>{course.level}</span>
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-2 text-yellow-400" />
                <span>{course.students} estudiantes</span>
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 mr-2 text-yellow-400" />
                <span>
                  {course.rating} ({course.reviews} reseñas)
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-3xl font-bold">S/.{course.price}</div>
              {course.originalPrice && (
                <div className="text-lg text-purple-300 line-through">S/.{course.originalPrice}</div>
              )}
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-auto" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <button className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-colors">
                  <Play className="h-8 w-8 text-white ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
