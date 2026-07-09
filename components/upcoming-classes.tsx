import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Video } from "lucide-react"

const upcomingClasses = [
  {
    title: "Sesión en Vivo: DAX Avanzado",
    course: "Analítica de Datos con Power BI",
    date: "2024-01-15",
    time: "19:00 - 21:00",
    instructor: "Ana García",
    type: "live",
    status: "confirmed",
  },
  {
    title: "Workshop: Casos Prácticos Reales",
    course: "Data Storytelling con Power BI",
    date: "2024-01-18",
    time: "18:00 - 20:00",
    instructor: "Carlos Mendoza",
    type: "workshop",
    status: "pending",
  },
]

export function UpcomingClasses() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Próximas Clases</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingClasses.map((class_, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{class_.title}</h3>
                  <p className="text-xs text-gray-600">{class_.course}</p>
                </div>
                <Badge variant={class_.type === "live" ? "default" : "secondary"}>
                  {class_.type === "live" ? "En Vivo" : "Workshop"}
                </Badge>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date(class_.date).toLocaleDateString("es-ES", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  {class_.time}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Video className="h-4 w-4 mr-2" />
                  Instructor: {class_.instructor}
                </div>
              </div>

              <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                {class_.status === "confirmed" ? "Unirse a la Clase" : "Confirmar Asistencia"}
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
