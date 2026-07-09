import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Star, Target, Trophy } from "lucide-react"

const achievements = [
  {
    title: "Primera Lección Completada",
    description: "Completaste tu primera lección",
    icon: Star,
    color: "text-yellow-500",
    earned: true,
    date: "15 Dic 2023",
  },
  {
    title: "Estudiante Dedicado",
    description: "5 días consecutivos de estudio",
    icon: Target,
    color: "text-blue-500",
    earned: true,
    date: "20 Dic 2023",
  },
  {
    title: "Módulo Maestro",
    description: "Completaste un módulo completo",
    icon: Award,
    color: "text-purple-500",
    earned: true,
    date: "25 Dic 2023",
  },
  {
    title: "Graduado Exitoso",
    description: "Completa tu primer curso",
    icon: Trophy,
    color: "text-green-500",
    earned: false,
    date: null,
  },
]

export function Achievements() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Logros</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`flex items-start space-x-3 p-3 rounded-lg ${
                achievement.earned ? "bg-gray-50" : "bg-gray-25 opacity-60"
              }`}
            >
              <div className={`p-2 rounded-full ${achievement.earned ? "bg-white" : "bg-gray-200"}`}>
                <achievement.icon className={`h-4 w-4 ${achievement.earned ? achievement.color : "text-gray-400"}`} />
              </div>

              <div className="flex-1">
                <h3 className={`font-medium text-sm ${achievement.earned ? "text-gray-900" : "text-gray-500"}`}>
                  {achievement.title}
                </h3>
                <p className={`text-xs ${achievement.earned ? "text-gray-600" : "text-gray-400"}`}>
                  {achievement.description}
                </p>
                {achievement.earned && achievement.date && (
                  <Badge variant="outline" className="mt-1 text-xs">
                    {achievement.date}
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
