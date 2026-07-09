import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Clock, Users, Star, Award } from "lucide-react"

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
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="bg-white/90 text-purple-700">
              {course.level}
            </Badge>
          </div>
          <div className="absolute top-4 right-4">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">S/.{course.price}</Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>

        <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {course.duration}
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            {course.students} estudiantes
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

      <CardFooter className="p-6 pt-0">
        <div className="flex gap-2 w-full">
          <Button variant="outline" className="flex-1" asChild>
            <Link href={`/course/${course.id}`}>Ver Detalles</Link>
          </Button>
          <Button
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            asChild
          >
            <Link href={`/course/${course.id}`}>Inscribirse</Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
