import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "María Rodriguez",
    role: "Analista de Datos",
    company: "TechCorp",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "El curso de Power BI cambió completamente mi carrera. Ahora trabajo como analista de datos en una empresa líder. La metodología práctica fue clave para mi éxito.",
  },
  {
    name: "José Martínez",
    role: "Business Intelligence Manager",
    company: "DataSolutions",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Excelente calidad de enseñanza. Los casos prácticos reales me permitieron aplicar inmediatamente lo aprendido en mi trabajo. Totalmente recomendado.",
  },
  {
    name: "Carmen Silva",
    role: "Consultora BI",
    company: "Freelance",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Gracias a Kognodemy pude hacer la transición a consultoría independiente. El certificado a nombre de la nación me abrió muchas puertas.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Lo que Dicen Nuestros Estudiantes</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Historias reales de transformación profesional</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 relative">
              <CardContent className="p-6">
                <div className="absolute top-4 right-4 text-purple-200">
                  <Quote className="h-8 w-8" />
                </div>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                  ))}
                </div>

                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>

                <div className="flex items-center">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">
                      {testimonial.role} en {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
