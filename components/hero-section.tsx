"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, Award, Clock, CheckCircle, ShieldCheck, PlayCircle } from "lucide-react"
import { openWhatsApp } from "@/lib/whatsapp"
import { VACANCIES_LEFT, CONTENT_REVISION } from "@/lib/promo"

export function HeroSection() {
  const handleFreeClass = () => {
    openWhatsApp(
      "¡Hola! Quiero acceder a la clase gratuita de 15 min de Power BI antes de inscribirme. ¿Me la comparten?",
      "hero_free_class",
    )
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 overflow-hidden">
      <div className="relative container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Domina{" "}
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  Power BI 2026
                </span>{" "}
                con casos reales de empresas peruanas
              </h1>
              <p className="text-xl text-purple-100 max-w-2xl">
                Desarrolla habilidades de alta demanda con metodología 90% práctica.{" "}
                <span className="font-semibold text-white">
                  Certificado a nombre de la nación • Aplica lo aprendido desde la semana 1.
                </span>
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-yellow-400 mr-2" />
                  <span className="text-2xl font-bold">500+</span>
                </div>
                <p className="text-purple-200 text-sm">Estudiantes</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-6 w-6 text-yellow-400 mr-2" />
                  <span className="text-2xl font-bold">95%</span>
                </div>
                <p className="text-purple-200 text-sm">Satisfacción</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="h-6 w-6 text-yellow-400 mr-2" />
                  <span className="text-2xl font-bold">24h</span>
                </div>
                <p className="text-purple-200 text-sm">Por curso</p>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-purple-100">Certificado a nombre de la nación</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-purple-100">Metodología Learning by Doing</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-purple-100">Casos prácticos reales de empresas</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-purple-900 hover:bg-gray-100 font-semibold" asChild>
                  <Link href="/courses">Reservar mi cupo → Solo {VACANCIES_LEFT} vacantes</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white bg-transparent hover:bg-white/10"
                  onClick={handleFreeClass}
                >
                  <PlayCircle className="h-5 w-5 mr-2" />
                  ¿No estás listo? Ver clase gratuita de 15 min →
                </Button>
              </div>
              {/* Microcopy de reducción de riesgo bajo el CTA */}
              <div className="flex items-center gap-2 text-sm text-purple-100">
                <ShieldCheck className="h-4 w-4 text-green-400" />
                <span>Garantía: 7 días o te devolvemos tu inversión</span>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/images/business-intelligence-hero.webp"
                alt="Profesional trabajando con análisis de datos y Business Intelligence"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-black p-3 rounded-lg shadow-lg z-20">
              <div className="text-sm font-semibold">¡Nuevo!</div>
              <div className="text-xs">Contenido revisado {CONTENT_REVISION}</div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg z-20">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-800">Entregamos Certificado a nombre de la nación</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
