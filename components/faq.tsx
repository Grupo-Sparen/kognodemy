import { Card, CardContent } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, MessageCircle } from "lucide-react"
import { waLink } from "@/lib/whatsapp"

// Ordenadas por frecuencia de duda pre-compra: 1) precio/pago, 2) certificado, 3) requisitos.
// NOTA(legal): validar la afirmación sobre el reconocimiento del certificado por el
// Ministerio de Educación del Perú antes de publicar.
const faqs = [
  {
    question: "¿Cuáles son las formas de pago y el precio?",
    answer:
      "Puedes pagar con todas las tarjetas de crédito y débito, transferencia bancaria o en 2 cuotas sin intereses. El curso de Power BI tiene un precio de S/.280 e incluye mentoría 1:1. Además, cuentas con garantía de 7 días: si no es para ti, te devolvemos tu inversión.",
  },
  {
    question: "¿Qué validez tiene el certificado a nombre de la nación?",
    answer:
      "Recibes un certificado reconocido por el Ministerio de Educación del Perú, válido para agregar a tu perfil de LinkedIn y a tu CV. Valida tus competencias en Business Intelligence y Power BI ante empleadores y clientes.",
  },
  {
    question: "¿Necesito experiencia previa en Power BI?",
    answer:
      "No es necesario. Nuestros cursos están diseñados para diferentes niveles: comenzamos desde lo básico y avanzamos gradualmente con casos prácticos reales, asegurando que todos puedan seguir el ritmo.",
  },
  {
    question: "¿Cómo funciona la metodología Learning by Doing?",
    answer:
      "Nuestros cursos son 90% prácticos. Trabajarás con casos reales de empresas peruanas, desarrollarás proyectos completos y aplicarás de inmediato lo que aprendes, garantizando un aprendizaje efectivo y aplicable en tu trabajo.",
  },
  {
    question: "¿Cuál es la duración de los cursos?",
    answer:
      "Cada curso de Power BI tiene una duración de 24 horas académicas, distribuidas aproximadamente en un mes. Las clases son en vivo y también quedan grabadas para tu repaso, con acceso de por vida.",
  },
  {
    question: "¿Ofrecen soporte después del curso?",
    answer:
      "Sí, ofrecemos soporte post-curso a nuestros graduados. Incluye acceso a una comunidad exclusiva, actualizaciones de contenido y sesiones de seguimiento para resolver tus dudas.",
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

export function FAQ() {
  return (
    <section className="py-20 bg-gray-50">
      {/* Schema markup FAQPage (JSON-LD) para rich snippets en Google → +CTR orgánico */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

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
                      <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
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

          {/* Micro-CTA después de FAQ */}
          <div className="text-center pt-6">
            <a
              href={waLink("¡Hola! Tengo una duda que no encontré en las preguntas frecuentes. ¿Me pueden ayudar?")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-purple-600 font-medium hover:text-purple-700 transition-colors"
            >
              <MessageCircle className="h-5 w-5 text-green-600" />
              ¿Tu duda no está aquí? Háblanos por WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
