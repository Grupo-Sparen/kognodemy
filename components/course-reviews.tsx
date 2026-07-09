import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, BadgeCheck, TrendingUp } from "lucide-react"

interface CourseReviewsProps {
  courseId: number
  rating: number
  reviewCount: number
}

// NOTA(negocio): reemplazar por reseñas reales con foto y cargo verificable.
// Pendiente: sumar video-testimonio de máx. 30s con subtítulos cuando esté disponible el material.
const sampleReviews = [
  {
    name: "Ana Pérez",
    role: "Analista Junior en retail",
    rating: 5,
    date: "Hace 2 semanas",
    comment: "Excelente curso, muy práctico y bien estructurado. El instructor explica de manera muy clara.",
    result: "Automaticé mis reportes semanales",
    avatar: "/placeholder.svg?height=40&width=40",
    verified: true,
  },
  {
    name: "Carlos López",
    role: "Coordinador de Operaciones",
    rating: 5,
    date: "Hace 1 mes",
    comment: "Me ayudó mucho en mi trabajo actual. Los casos prácticos son muy útiles y aplicables de inmediato.",
    result: "Ahorré 8 horas semanales",
    avatar: "/placeholder.svg?height=40&width=40",
    verified: true,
  },
  {
    name: "María González",
    role: "Asistente de Finanzas",
    rating: 4,
    date: "Hace 2 meses",
    comment: "Buen contenido, aunque me hubiera gustado más tiempo en algunos temas avanzados.",
    result: "Creé mi primer dashboard ejecutivo",
    avatar: "/placeholder.svg?height=40&width=40",
    verified: true,
  },
]

export function CourseReviews({ courseId, rating, reviewCount }: CourseReviewsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Reseñas del Curso</span>
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {rating} ({reviewCount} reseñas)
            </span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {sampleReviews.map((review, index) => (
            <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
              <div className="flex items-start space-x-3">
                <img
                  src={review.avatar || "/placeholder.svg"}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <h4 className="font-medium text-gray-900 flex items-center gap-1">
                        {review.name}
                        {review.verified && <BadgeCheck className="h-4 w-4 text-blue-600" />}
                      </h4>
                      <p className="text-xs text-gray-500">{review.role}</p>
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < review.rating ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{review.comment}</p>
                  {/* Resultado medible */}
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 rounded-full px-2 py-0.5">
                    <TrendingUp className="h-3 w-3" />
                    {review.result}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
