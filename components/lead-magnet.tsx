"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Download, CheckCircle2, Lock } from "lucide-react"
import { openWhatsApp } from "@/lib/whatsapp"

/**
 * Lead magnet: captura de email para nurturing.
 * Sin backend, el email se entrega al asesor vía WhatsApp (funcional de inmediato).
 * TODO(negocio): conectar a un CRM/email marketing para automatizar el envío del checklist.
 */
export function LeadMagnet() {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    openWhatsApp(
      `¡Hola! Quiero el checklist gratuito "5 Errores que frenan tu carrera en Data". Mi correo es: ${email}`,
      "lead_magnet_checklist",
    )
    setSent(true)
  }

  return (
    <div className="bg-white border border-purple-100 rounded-2xl shadow-lg p-8 md:p-10">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 mb-3">
            <Download className="h-4 w-4" />
            Descarga gratis
          </span>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Checklist: "5 Errores que frenan tu carrera en Data"
          </h3>
          <p className="text-gray-600">
            Descubre los errores más comunes que estancan a los analistas y cómo evitarlos. Ideal si aún no estás
            listo para inscribirte.
          </p>
        </div>

        <div>
          {sent ? (
            <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl p-5">
              <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-green-800">¡Listo! Te contactamos por WhatsApp</p>
                <p className="text-sm text-green-700">Te enviaremos el checklist y resolveremos tus dudas.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <label htmlFor="lead-email" className="block text-sm font-medium text-gray-700">
                Te enviaremos el checklist aquí
              </label>
              <Input
                id="lead-email"
                type="email"
                required
                placeholder="tucorreo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Recibir checklist gratis
              </Button>
              <p className="flex items-center justify-center gap-1 text-xs text-gray-400 text-center">
                <Lock className="h-3 w-3" />
                Sin spam. Cancela cuando quieras.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
