import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star } from "lucide-react"

interface CourseReviewsProps {
  courseId: number
  rating: number
  reviewCount: number
}

const sampleReviews = [
  {
    name: "Ana Pérez",
    rating: 5,
    date: "Hace 2 semanas",
    comment: "Excelente curso, muy práctico y bien estructurado. El instructor explica de manera muy clara.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    name: "Carlos López",
    rating: 5,
    date: "Hace 1 mes",
    comment: "Me ayudó mucho en mi trabajo actual. Los casos prácticos son muy útiles.",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    name: "María González",
    rating: 4,
    date: "Hace 2 meses",
    comment: "Buen contenido, aunque me hubiera gustado más tiempo en algunos temas avanzados.",
    avatar: "/placeholder.svg?height=40&width=40",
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
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{review.name}</h4>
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
                  <p className="text-gray-600 text-sm">{review.comment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
