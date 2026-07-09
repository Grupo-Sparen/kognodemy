import { Lightbulb, Zap, Heart, Users, Award, Headphones } from "lucide-react"

const values = [
  {
    icon: Lightbulb,
    title: "Innovación",
    description: "Constantemente buscamos nuevas formas de mejorar la experiencia de aprendizaje",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Trascendencia",
    description: "Creamos impacto duradero en la vida profesional de nuestros estudiantes",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Heart,
    title: "Pasión",
    description: "Amamos lo que hacemos y se refleja en cada curso que creamos",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Users,
    title: "Accesibilidad",
    description: "Educación de calidad al alcance de todos, sin barreras",
    color: "from-green-500 to-teal-500",
  },
  {
    icon: Award,
    title: "Empoderamiento",
    description: "Damos a nuestros estudiantes las herramientas para el éxito",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Headphones,
    title: "Orientación al Servicio",
    description: "Nuestros estudiantes son el centro de todo lo que hacemos",
    color: "from-indigo-500 to-purple-500",
  },
]

export function CompanyValues() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestros Valores</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Los principios que guían nuestro trabajo y definen nuestra cultura empresarial
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div
                className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
