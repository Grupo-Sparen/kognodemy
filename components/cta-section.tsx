"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, ShieldCheck, MessageCircle } from "lucide-react"
import { openWhatsApp } from "@/lib/whatsapp"
import { VACANCIES_LEFT } from "@/lib/promo"

export function CTASection() {
  const handleAdvisor = () => {
    openWhatsApp(
      "¡Hola! Antes de inscribirme quiero resolver algunas dudas con un asesor. ¿Me pueden ayudar?",
      "home_cta_whatsapp",
    )
  }

  return (
    <section className="py-20 bg-gradient-to-r from-purple-900 to-pink-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Únete a los profesionales que ya transformaron su carrera
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Aprende Business Intelligence con casos reales de empresas peruanas y empieza a aplicar desde la semana 1.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Certificación oficial</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>90% práctica</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Casos reales</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-purple-900 hover:bg-gray-100 font-semibold" asChild>
              <Link href="/courses">Reservar mi cupo → Solo {VACANCIES_LEFT} vacantes</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white/10"
              onClick={handleAdvisor}
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              Hablar con un asesor
            </Button>
          </div>

          {/* Reducción de riesgo */}
          <div className="flex items-center justify-center gap-2 text-purple-100 mt-6">
            <ShieldCheck className="h-5 w-5 text-green-400" />
            <span>Garantía de 7 días o te devolvemos tu inversión</span>
          </div>
        </div>
      </div>
    </section>
  )
}
