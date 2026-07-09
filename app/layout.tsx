import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Kognodemy | Cursos de Power BI con casos reales de empresas peruanas",
  description:
    "Domina Power BI y Business Intelligence con cursos 90% prácticos, casos reales de empresas peruanas y certificado a nombre de la nación. Aplica desde la semana 1. Garantía de 7 días.",
  keywords: [
    "curso Power BI Perú",
    "Business Intelligence",
    "Data Storytelling",
    "análisis de datos",
    "certificado a nombre de la nación",
    "dashboards",
  ],
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}
