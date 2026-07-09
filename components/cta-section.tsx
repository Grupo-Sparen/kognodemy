"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export function CTASection() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle email submission
    console.log("Email submitted:", email)
  }

  return (
    <section className="py-20 bg-gradient-to-r from-purple-900 to-pink-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">¿Listo para Transformar tu Carrera?</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Únete a cientos de profesionales que ya han transformado sus carreras con nuestros cursos de Business
            Intelligence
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
            <Button size="lg" className="bg-white text-purple-900 hover:bg-gray-100" asChild>
              <Link href="/courses">Ver Cursos Disponibles</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-gray-900 bg-white hover:bg-gray-100 hover:text-gray-900"
              asChild
            >
              <Link href="/contact">Contacto</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
