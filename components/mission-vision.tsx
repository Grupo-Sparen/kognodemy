import { Card, CardContent } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Target, Eye, Heart, ChevronDown } from "lucide-react"

export function MissionVision() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Collapsible>
            <CollapsibleTrigger className="w-full group">
              <div className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-xl px-6 py-5 transition-colors">
                <span className="text-lg font-semibold text-gray-900">Conoce nuestra misión, visión y valores</span>
                <ChevronDown className="h-5 w-5 text-gray-400 transition-transform group-data-[state=open]:rotate-180" />
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="space-y-6 pt-6">
                <Card className="border-l-4 border-l-purple-600">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <Target className="h-8 w-8 text-purple-600 mr-3" />
                      <h3 className="text-2xl font-bold text-gray-900">Nuestra Misión</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      Mejorar vidas a través del aprendizaje proporcionando un desarrollo de habilidades flexible y
                      eficaz para empoderar a organizaciones e individuos.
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
                      Innovación, Trascendencia, Pasión, Accesibilidad, Empoderamiento y Orientación al Servicio guían
                      cada decisión que tomamos.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    </section>
  )
}
