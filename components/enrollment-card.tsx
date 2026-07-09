"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Users, Award, CreditCard, Shield, ShieldCheck, MessageCircle } from "lucide-react"
import { openWhatsApp } from "@/lib/whatsapp"
import { PROMO_DEADLINE, VACANCIES_LEFT } from "@/lib/promo"

interface EnrollmentCardProps {
  course: {
    title: string
    price: number
    originalPrice?: number
    duration: string
    level: string
    students: number
    features: string[]
  }
}

export function EnrollmentCard({ course }: EnrollmentCardProps) {
  const [isEnrolling] = useState(false)

  const handleEnrollment = () => {
    openWhatsApp(
      `¡Hola! Quiero comenzar mi inscripción al curso "${course.title}". ¿Me indican el proceso y las formas de pago?`,
      "enrollment_card_primary",
    )
  }

  const handleAdvisor = () => {
    openWhatsApp(
      `¡Hola! Tengo algunas dudas sobre el curso "${course.title}" antes de inscribirme. ¿Me pueden asesorar?`,
      "enrollment_card_advisor",
    )
  }

  return (
    <Card className="sticky top-8">
      <CardHeader>
        <CardTitle className="text-center">
          <div className="text-3xl font-bold text-gray-900 mb-2">S/.{course.price}</div>
          {course.originalPrice && <div className="text-lg text-gray-500 line-through">S/.{course.originalPrice}</div>}
          {/* Badge de flexibilidad de pago */}
          <Badge variant="secondary" className="mt-2 font-normal bg-purple-50 text-purple-700">
            <CreditCard className="h-3 w-3 mr-1" />
            Pago en 2 cuotas sin intereses
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <Button
          onClick={handleEnrollment}
          disabled={isEnrolling}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-base py-6 h-auto whitespace-normal leading-snug"
        >
          {isEnrolling ? "Procesando..." : "Comenzar mi transformación → Acceso inmediato"}
        </Button>

        {/* Reducción de riesgo bajo el CTA */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
          <ShieldCheck className="h-4 w-4 text-green-600" />
          <span>Garantía: 7 días o te devolvemos tu inversión</span>
        </div>

        {/* WhatsApp como CTA alternativo */}
        <Button variant="outline" onClick={handleAdvisor} className="w-full">
          <MessageCircle className="h-4 w-4 mr-2 text-green-600" />
          ¿Dudas antes de inscribirte? Habla con un asesor →
        </Button>

        {/* Prueba social final */}
        <p className="text-center text-sm text-gray-500">
          Únete a {course.students} profesionales que ya transformaron su carrera
        </p>

        <div className="text-center text-sm text-gray-500 border-t pt-4">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Shield className="h-4 w-4" />
            <span>Pago 100% seguro</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <CreditCard className="h-4 w-4" />
            <span>Aceptamos todas las tarjetas</span>
          </div>
        </div>

        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">Este curso incluye:</h4>
          <div className="space-y-3">
            {course.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="text-sm text-gray-600">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-6 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-gray-400" />
              <span>Duración</span>
            </div>
            <span className="font-medium">{course.duration}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <Award className="h-4 w-4 text-gray-400" />
              <span>Nivel</span>
            </div>
            <Badge variant="secondary">{course.level}</Badge>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-gray-400" />
              <span>Estudiantes</span>
            </div>
            <span className="font-medium">{course.students}</span>
          </div>
        </div>

        {/* Urgencia específica y creíble */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="text-sm text-yellow-800">
            <strong>¡Oferta limitada!</strong> Precio especial válido hasta el {PROMO_DEADLINE} • Solo {VACANCIES_LEFT}{" "}
            vacantes.
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
