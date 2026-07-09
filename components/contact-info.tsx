import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Información de Contacto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Mail className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Correo Electrónico</h3>
              <p className="text-gray-600">info@kognodemy.com</p>
              <p className="text-sm text-gray-500">Respuesta en 24 horas</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Phone className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Teléfono</h3>
              <p className="text-gray-600">+51 999 999 999</p>
              <p className="text-sm text-gray-500">Lun - Vie: 9AM - 6PM</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <MessageCircle className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">WhatsApp</h3>
              <p className="text-gray-600">+51 999 999 999</p>
              <p className="text-sm text-gray-500">Respuesta inmediata</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <MapPin className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Modalidad</h3>
              <p className="text-gray-600">100% Virtual</p>
              <p className="text-sm text-gray-500">Acceso desde cualquier lugar</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Horario de Atención</h3>
              <p className="text-gray-600">Lunes a Viernes</p>
              <p className="text-sm text-gray-500">9:00 AM - 6:00 PM (GMT-5)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
