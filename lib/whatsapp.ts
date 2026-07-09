// Configuración central y helpers de WhatsApp (canal principal de conversión).
// TODO(negocio): reemplazar por el número real del asesor comercial.
export const WHATSAPP_NUMBER = "51999999999"

// Horario de atención mostrado junto a las promesas de respuesta.
export const WHATSAPP_HOURS = "Lun-Vie 9AM-6PM"

/** Construye la URL de WhatsApp con un mensaje pre-cargado. */
export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/**
 * Envía un evento a la capa de datos (dataLayer) para medir conversiones por
 * WhatsApp desde GA4 / Google Tag Manager.
 * TODO(negocio): conectar el ID de medición de GA4 para activar el reporte.
 */
export function trackWhatsApp(location: string): void {
  if (typeof window === "undefined") return
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event: "whatsapp_click", location, channel: "whatsapp" })
}

/** Abre WhatsApp en una pestaña nueva y registra la conversión. */
export function openWhatsApp(message: string, location = "generic"): void {
  trackWhatsApp(location)
  if (typeof window !== "undefined") {
    window.open(waLink(message), "_blank", "noopener,noreferrer")
  }
}
