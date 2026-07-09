import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart } from "lucide-react"

export function MissionVision() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
              alt="Equipo trabajando en análisis de datos"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>

          <div className="space-y-8">
            <Card className="border-l-4 border-l-purple-600">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Target className="h-8 w-8 text-purple-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Nuestra Misión</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Mejorar vidas a través del aprendizaje proporcionando un desarrollo de habilidades flexible y eficaz
                  para empoderar a organizaciones e individuos.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-pink-600">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Eye className="h-8 w-8 text-pink-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Nuestra Visión</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Imaginamos un mundo donde cualquier persona, en cualquier lugar, tenga el poder de transformar sus
                  vidas a través del aprendizaje de nuevos conocimientos.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-600">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Heart className="h-8 w-8 text-orange-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Nuestros Valores</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Innovación, Trascendencia, Pasión, Accesibilidad, Empoderamiento y Orientación al Servicio guían cada
                  decisión que tomamos.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
