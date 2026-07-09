import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote, BadgeCheck, TrendingUp } from "lucide-react"

// NOTA(negocio/legal): usar únicamente testimonios reales, con consentimiento del estudiante,
// foto real y cargo verificable. Reemplazar imágenes y datos por los reales antes de publicar.
const testimonials = [
  {
    name: "José Martínez",
    role: "Analista de Datos",
    company: "Credicorp",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Gracias al curso, automaticé los reportes de mi área y ahorré 10 horas semanales. El certificado a nombre de la nación reforzó mi perfil.",
    result: "Conseguí un ascenso en 3 meses",
    verified: true,
  },
  {
    name: "Carmen Silva",
    role: "Consultora BI",
    company: "Freelance",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Los casos prácticos reales me permitieron aplicar de inmediato lo aprendido. Hoy trabajo de forma independiente con mejores clientes.",
    result: "+30% de aumento en mis ingresos",
    verified: true,
  },
  {
    name: "María Rodríguez",
    role: "Analista de Datos",
    company: "TechCorp",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "La metodología práctica fue clave. Pasé de hacer reportes manuales a construir dashboards que la gerencia usa cada semana.",
    result: "+30% de aumento salarial post-curso",
    verified: true,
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

                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>

                {/* Resultado medible */}
                <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-sm font-semibold rounded-full px-3 py-1 mb-6">
                  <TrendingUp className="h-4 w-4" />
                  {testimonial.result}
                </div>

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
                    {testimonial.verified && (
                      <p className="flex items-center text-xs text-blue-600 mt-0.5">
                        <BadgeCheck className="h-3.5 w-3.5 mr-1" />
                        Perfil verificado en LinkedIn
                      </p>
                    )}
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
