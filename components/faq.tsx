import { Card, CardContent } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "¿Qué incluye el certificado a nombre de la nación?",
    answer:
      "Nuestros certificados son reconocidos oficialmente y validan las competencias adquiridas en Business Intelligence. Son ideales para mejorar tu perfil profesional y aumentar tus oportunidades laborales.",
  },
  {
    question: "¿Cómo funciona la metodología Learning by Doing?",
    answer:
      "Nuestros cursos son 90% prácticos. Trabajarás con casos reales de empresas, desarrollarás proyectos completos y aplicarás inmediatamente lo que aprendes. Esto garantiza un aprendizaje efectivo y aplicable.",
  },
  {
    question: "¿Necesito experiencia previa en Power BI?",
    answer:
      "No es necesario. Nuestros cursos están diseñados para diferentes niveles. Comenzamos desde lo básico y avanzamos gradualmente, asegurando que todos puedan seguir el ritmo.",
  },
  {
    question: "¿Cuál es la duración de los cursos?",
    answer:
      "Cada curso tiene una duración de 24 horas académicas, distribuidas aproximadamente en un mes. Las clases son en vivo y también quedan grabadas para tu repaso.",
  },
  {
    question: "¿Ofrecen soporte después del curso?",
    answer:
      "Sí, ofrecemos soporte continuo a nuestros graduados. Incluye acceso a una comunidad exclusiva, actualizaciones de contenido y sesiones de seguimiento.",
  },
  {
    question: "¿Cuáles son las formas de pago disponibles?",
    answer:
      "Aceptamos todas las tarjetas de crédito y débito, transferencias bancarias y pagos en cuotas. También ofrecemos descuentos por pago completo.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Preguntas Frecuentes</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encuentra respuestas a las preguntas más comunes sobre nuestros cursos
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index}>
              <Collapsible>
                <CollapsibleTrigger className="w-full">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-left font-semibold text-gray-900">{faq.question}</h3>
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    </div>
                  </CardContent>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="px-6 pb-6 pt-0">
                    <p className="text-gray-600">{faq.answer}</p>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
