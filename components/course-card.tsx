import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Clock, Users, Star, Award, Zap, TrendingUp, CreditCard, Flame } from "lucide-react"

interface Course {
  id: number
  title: string
  description: string
  duration: string
  level: string
  price: number
  image: string
  features: string[]
  instructor: string
  rating: number
  students: number
  benefit?: string
  nextGroup?: string
  popular?: boolean
}

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden">
          <img
            src={course.image || "/placeholder.svg"}
            alt={course.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <Badge variant="secondary" className="bg-white/90 text-purple-700">
              {course.level}
            </Badge>
            {course.popular && (
              <Badge className="bg-yellow-400 text-black hover:bg-yellow-400">
                <TrendingUp className="h-3 w-3 mr-1" />
                Más elegido por analistas
              </Badge>
            )}
          </div>
          <div className="absolute top-4 right-4">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">S/.{course.price}</Badge>
          </div>
          {course.nextGroup && (
            <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-xs font-medium px-4 py-1.5 flex items-center justify-center gap-1">
              <Flame className="h-3 w-3 text-orange-400" />
              Próximo grupo: {course.nextGroup}
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
          {course.title}
        </h3>
        {course.benefit && (
          <p className="flex items-center text-sm font-medium text-purple-600 mb-2">
            <Zap className="h-4 w-4 mr-1.5 flex-shrink-0" />
            {course.benefit}
          </p>
        )}
        <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>

        <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {course.duration}
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            {course.students} profesionales como tú
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 mr-1 text-yellow-500" />
            {course.rating}
          </div>
        </div>

        <div className="space-y-2 mb-4">
          {course.features.slice(0, 2).map((feature, index) => (
            <div key={index} className="flex items-center text-sm text-gray-600">
              <Award className="h-3 w-3 mr-2 text-green-500" />
              {feature}
            </div>
          ))}
        </div>

        <p className="text-sm text-gray-500">
          Instructor: <span className="font-medium text-gray-700">{course.instructor}</span>
        </p>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex-col gap-3">
        <div className="flex gap-2 w-full">
          <Button variant="outline" className="flex-1" asChild>
            <Link href={`/course/${course.id}`}>Ver syllabus</Link>
          </Button>
          <Button
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            asChild
          >
            <Link href={`/course/${course.id}`}>Inscribirse</Link>
          </Button>
        </div>
        {/* Microcopy de reducción de riesgo */}
        <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500 w-full">
          <CreditCard className="h-3 w-3" />
          Acceso inmediato • Pago en cuotas disponible
        </p>
      </CardFooter>
    </Card>
  )
}
