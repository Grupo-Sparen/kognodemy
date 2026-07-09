"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Send, Lock, Clock, CheckCircle2 } from "lucide-react"
import { openWhatsApp } from "@/lib/whatsapp"

const courseOptions: Record<string, string> = {
  "power-bi": "Analítica de Datos con Power BI",
  storytelling: "Data Storytelling con Power BI",
  ambos: "Ambos cursos",
  "no-seguro": "Aún no estoy seguro",
}

const objectiveOptions: Record<string, string> = {
  ascenso: "Conseguir un ascenso / mejor salario",
  freelance: "Trabajar como freelance / consultor",
  actualizacion: "Actualizar mis habilidades",
  "cambio-carrera": "Cambiar de carrera hacia Data",
}

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    objective: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Segmentación del lead: se envía al asesor por WhatsApp con curso + objetivo para nurturing.
    // TODO(negocio): conectar a un CRM/email para automatizar la segmentación.
    const message =
      `¡Hola! Quiero mi plan de formación personalizado.\n\n` +
      `• Nombre: ${formData.name}\n` +
      `• Email: ${formData.email}\n` +
      (formData.phone ? `• Teléfono: ${formData.phone}\n` : "") +
      `• Curso de interés: ${courseOptions[formData.course] ?? "Sin especificar"}\n` +
      `• Objetivo: ${objectiveOptions[formData.objective] ?? "Sin especificar"}\n` +
      (formData.message ? `• Mensaje: ${formData.message}\n` : "")

    openWhatsApp(message, "contact_form")

    setIsSubmitting(false)
    setFormData({ name: "", email: "", phone: "", course: "", objective: "", message: "" })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Obtén tu plan de formación personalizado en 24h</CardTitle>
        <p className="text-gray-600">
          Cuéntanos tu objetivo y te recomendamos la ruta ideal para transformar tu carrera con Business Intelligence.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre Completo *</Label>
              <Input
                id="name"
                placeholder="Ingresa tu nombre completo"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico *</Label>
              <Input
                id="email"
                type="email"
                placeholder="ejemplo@correo.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <p className="text-xs text-gray-400">Te enviaremos tu recomendación aquí</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono / WhatsApp</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+51 999 999 999"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <p className="text-xs text-gray-400">Para responderte más rápido por WhatsApp</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="course">¿En qué curso estás interesado? *</Label>
              <Select value={formData.course} onValueChange={(value) => setFormData({ ...formData, course: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un curso" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="power-bi">Analítica de Datos con Power BI</SelectItem>
                  <SelectItem value="storytelling">Data Storytelling con Power BI</SelectItem>
                  <SelectItem value="ambos">Ambos cursos</SelectItem>
                  <SelectItem value="no-seguro">Aún no estoy seguro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="objective">¿Cuál es tu objetivo principal? *</Label>
            <Select value={formData.objective} onValueChange={(value) => setFormData({ ...formData, objective: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona tu objetivo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ascenso">Conseguir un ascenso / mejor salario</SelectItem>
                <SelectItem value="freelance">Trabajar como freelance / consultor</SelectItem>
                <SelectItem value="actualizacion">Actualizar mis habilidades</SelectItem>
                <SelectItem value="cambio-carrera">Cambiar de carrera hacia Data</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-400">Con esto personalizamos tu recomendación</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Mensaje (opcional)</Label>
            <Textarea
              id="message"
              rows={4}
              placeholder="Cuéntanos más sobre tu situación actual..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Enviando..." : "Recibir mi plan personalizado"}
            <Send className="h-4 w-4 ml-2" />
          </Button>

          {/* Trust badges post-CTA */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-green-600" />
              Datos seguros
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-purple-600" />
              Respuesta ≤24h
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-pink-600" />
              Sin compromiso
            </span>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
