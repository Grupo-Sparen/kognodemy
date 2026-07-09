import { Users, BookOpen, Award, TrendingUp } from "lucide-react"

const stats = [
  {
    icon: Users,
    number: "500+",
    label: "Estudiantes Graduados",
    description: "Han transformado sus carreras",
  },
  {
    icon: BookOpen,
    number: "2",
    label: "Cursos Especializados",
    description: "En Business Intelligence",
  },
  {
    icon: Award,
    number: "95%",
    label: "Tasa de Satisfacción",
    description: "De nuestros estudiantes",
  },
  {
    icon: TrendingUp,
    number: "85%",
    label: "Mejora Salarial",
    description: "Promedio después del curso",
    source: "Según encuesta a egresados 2025",
  },
]

export function CompanyStats() {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-900 to-pink-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Resultados</h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Los números que respaldan nuestro compromiso con la excelencia educativa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="h-8 w-8 text-black" />
                </div>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg font-semibold mb-2">{stat.label}</div>
                <div className="text-purple-200 text-sm">{stat.description}</div>
                {stat.source && <div className="text-purple-300/80 text-xs mt-2 italic">{stat.source}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
