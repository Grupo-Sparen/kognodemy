import Link from "next/link"
import { Building2, CalendarCheck, Award, ArrowRight } from "lucide-react"

// 3 pilares clave (reducidos de 6 para máxima escaneabilidad en <3s).
const features = [
  {
    icon: Building2,
    title: "Casos Reales",
    description: "Aprende con datos de empresas peruanas y aplica lo aprendido en tu trabajo desde la semana 1.",
  },
  {
    icon: CalendarCheck,
    title: "Actualización 2026",
    description: "Contenido revisado mensualmente para que domines las últimas funciones de Power BI.",
  },
  {
    icon: Award,
    title: "Certificación Oficial",
    description: "Certificado a nombre de la nación que valida tus habilidades ante empleadores.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">¿Por qué elegir Kognodemy?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tres razones que marcan la diferencia en tu desarrollo profesional
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg group-hover:from-purple-200 group-hover:to-pink-200 transition-colors">
                  <feature.icon className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Micro-CTA para quienes quieren más detalle sin saturar el scroll inicial */}
        <div className="text-center mt-10">
          <Link
            href="/about"
            className="inline-flex items-center text-purple-600 font-medium hover:text-purple-700 transition-colors"
          >
            Ver metodología completa
            <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
