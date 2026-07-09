import { Quote } from "lucide-react"

export function BrandStory() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-purple-100 mb-6">
            <Quote className="h-7 w-7 text-purple-600" />
          </div>
          <span className="text-purple-600 font-semibold">Nuestra historia</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">Por qué creamos Kognodemy</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Porque vimos que los cursos tradicionales no preparan para el mundo real: mucha teoría, poca práctica y casi
            ninguna conexión con lo que las empresas peruanas realmente necesitan. Creamos Kognodemy para cerrar esa
            brecha con metodología 90% práctica, casos reales y docentes que siguen activos en el mercado.
          </p>
        </div>
      </div>
    </section>
  )
}
