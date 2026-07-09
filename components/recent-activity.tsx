import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, PlayCircle, Award, MessageSquare } from "lucide-react"

const activities = [
  {
    type: "lesson_completed",
    title: "Completaste la lección 'Introducción a DAX'",
    course: "Analítica de Datos con Power BI",
    time: "Hace 2 horas",
    icon: CheckCircle,
    color: "text-green-500",
  },
  {
    type: "quiz_passed",
    title: "Aprobaste el quiz del Módulo 3",
    course: "Analítica de Datos con Power BI",
    time: "Hace 1 día",
    icon: Award,
    color: "text-yellow-500",
  },
  {
    type: "lesson_started",
    title: "Iniciaste 'Principios de Narrativa Visual'",
    course: "Data Storytelling con Power BI",
    time: "Hace 2 días",
    icon: PlayCircle,
    color: "text-blue-500",
  },
  {
    type: "comment",
    title: "Comentaste en el foro de discusión",
    course: "Analítica de Datos con Power BI",
    time: "Hace 3 días",
    icon: MessageSquare,
    color: "text-purple-500",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividad Reciente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className={`p-2 rounded-full bg-gray-100 ${activity.color}`}>
                <activity.icon className="h-4 w-4" />
              </div>

              <div className="flex-1">
                <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                <div className="flex items-center justify-between mt-1">
                  <Badge variant="outline" className="text-xs">
                    {activity.course}
                  </Badge>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
