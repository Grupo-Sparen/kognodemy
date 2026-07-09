import { Lightbulb, Target, Users, Award, BookOpen, Zap } from "lucide-react"

const features = [
  {
    icon: Lightbulb,
    title: "Innovación",
    description: "Metodologías de enseñanza innovadoras que se adaptan al mundo digital actual",
  },
  {
    icon: Target,
    title: "Orientación al Resultado",
    description: "Cursos diseñados para mejorar tu empleabilidad y desarrollo profesional",
  },
  {
    icon: Users,
    title: "Accesibilidad",
    description: "Educación de calidad accesible para todos, sin barreras geográficas",
  },
  {
    icon: Award,
    title: "Certificación Oficial",
    description: "Certificados a nombre de la nación que validan tus nuevas competencias",
  },
  {
    icon: BookOpen,
    title: "Learning by Doing",
    description: "90% práctica con casos reales de empresas para un aprendizaje efectivo",
  },
  {
    icon: Zap,
    title: "Empoderamiento",
    description: "Te damos las herramientas para transformar tu carrera profesional",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">¿Por qué elegir Kognodemy?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nuestros valores y metodología nos distinguen en el mercado de la educación online
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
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
      </div>
    </section>
  )
}
