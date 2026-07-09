import { Users, Target, Heart } from "lucide-react"

export function AboutHero() {
  return (
    <section className="bg-gradient-to-br from-purple-900 to-pink-900 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Sobre{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Kognodemy
            </span>
          </h1>
          <p className="text-xl text-purple-100 mb-12 max-w-3xl mx-auto">
            Somos una empresa enfocada en formar jóvenes en diferentes rubros que permitan su desarrollo profesional y
            personal
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <Users className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Nuestra Comunidad</h3>
              <p className="text-purple-200">Más de 500 estudiantes han transformado sus carreras con nosotros</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <Target className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Nuestro Enfoque</h3>
              <p className="text-purple-200">Metodología práctica con casos reales del mundo empresarial</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <Heart className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Nuestra Pasión</h3>
              <p className="text-purple-200">Creemos en el poder transformador de la educación de calidad</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
