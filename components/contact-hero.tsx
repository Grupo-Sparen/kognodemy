import { Mail, Phone, MapPin, Clock } from "lucide-react"

export function ContactHero() {
  return (
    <section className="bg-gradient-to-br from-purple-900 to-pink-900 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Contáctanos</h1>
          <p className="text-xl text-purple-100 mb-12 max-w-3xl mx-auto">
            ¿Tienes preguntas sobre nuestros cursos? Estamos aquí para ayudarte a dar el siguiente paso en tu carrera
            profesional.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <Mail className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-purple-200 text-sm">info@kognodemy.com</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <Phone className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Teléfono</h3>
              <p className="text-purple-200 text-sm">+51 999 999 999</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <MapPin className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Ubicación</h3>
              <p className="text-purple-200 text-sm">100% Virtual</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <Clock className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Horario</h3>
              <p className="text-purple-200 text-sm">Lun - Vie: 9AM - 6PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
