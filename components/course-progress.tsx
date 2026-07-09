import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlayCircle, CheckCircle, Clock } from "lucide-react"

const enrolledCourses = [
  {
    id: 1,
    title: "Analítica de Datos con Power BI",
    progress: 75,
    totalLessons: 20,
    completedLessons: 15,
    nextLesson: "DAX Avanzado",
    status: "En Progreso",
    image: "/placeholder.svg?height=100&width=150",
  },
  {
    id: 2,
    title: "Data Storytelling con Power BI",
    progress: 30,
    totalLessons: 18,
    completedLessons: 5,
    nextLesson: "Principios de Narrativa Visual",
    status: "En Progreso",
    image: "/placeholder.svg?height=100&width=150",
  },
]

export function CourseProgress() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Mis Cursos</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {enrolledCourses.map((course) => (
            <div key={course.id} className="border rounded-lg p-4">
              <div className="flex items-start space-x-4">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-20 h-14 object-cover rounded"
                />

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{course.title}</h3>
                    <Badge variant="secondary">{course.status}</Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progreso del curso</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-gray-600">
                          <CheckCircle className="h-4 w-4 mr-1 text-green-500" />
                          {course.completedLessons}/{course.totalLessons} lecciones
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Clock className="h-4 w-4 mr-1" />
                          Siguiente: {course.nextLesson}
                        </div>
                      </div>

                      <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600">
                        <PlayCircle className="h-4 w-4 mr-1" />
                        Continuar
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
