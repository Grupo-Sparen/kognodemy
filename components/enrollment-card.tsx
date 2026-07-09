"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Users, Award, CreditCard, Shield } from "lucide-react"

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
  const [isEnrolling, setIsEnrolling] = useState(false)

  const handleEnrollment = () => {
    const phoneNumber = "51999999999" // Fictitious Peru phone number
    const message = `Hola! Estoy interesado en inscribirme al curso "${course.title}". Me gustaría recibir más información sobre el proceso de inscripción y formas de pago. ¡Gracias!`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <Card className="sticky top-8">
      <CardHeader>
        <CardTitle className="text-center">
          <div className="text-3xl font-bold text-gray-900 mb-2">S/.{course.price}</div>
          {course.originalPrice && <div className="text-lg text-gray-500 line-through">S/.{course.originalPrice}</div>}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <Button
          onClick={handleEnrollment}
          disabled={isEnrolling}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg py-3"
        >
          {isEnrolling ? "Procesando..." : "Inscribirse Ahora"}
        </Button>

        <div className="text-center text-sm text-gray-500">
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

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="text-sm text-yellow-800">
            <strong>¡Oferta limitada!</strong> Precio especial válido por tiempo limitado.
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
