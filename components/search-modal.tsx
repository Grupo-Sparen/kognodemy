"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, BookOpen, Users, FileText } from "lucide-react"

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const searchResults = [
  {
    type: "course",
    title: "Analítica de Datos con Power BI",
    description: "Curso completo de 24 horas",
    icon: BookOpen,
    href: "/course/1",
  },
  {
    type: "course",
    title: "Data Storytelling con Power BI",
    description: "Aprende a contar historias con datos",
    icon: BookOpen,
    href: "/course/2",
  },
  {
    type: "instructor",
    title: "Ana García",
    description: "Instructora Senior de Power BI",
    icon: Users,
    href: "/instructors/ana-garcia",
  },
  {
    type: "blog",
    title: "10 Mejores Prácticas para Dashboards",
    description: "Artículo sobre visualización de datos",
    icon: FileText,
    href: "/blog/1",
  },
]

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("")
  const [filteredResults, setFilteredResults] = useState(searchResults)

  const handleSearch = (value: string) => {
    setQuery(value)
    if (value.trim() === "") {
      setFilteredResults(searchResults)
    } else {
      const filtered = searchResults.filter(
        (result) =>
          result.title.toLowerCase().includes(value.toLowerCase()) ||
          result.description.toLowerCase().includes(value.toLowerCase()),
      )
      setFilteredResults(filtered)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Buscar en Kognodemy</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar cursos, instructores, artículos..."
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
              autoFocus
            />
          </div>

          <div className="max-h-96 overflow-y-auto space-y-2">
            {filteredResults.length > 0 ? (
              filteredResults.map((result, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start h-auto p-4"
                  onClick={() => {
                    // Navigate to result
                    onClose()
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="bg-purple-100 p-2 rounded">
                      <result.icon className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">{result.title}</div>
                      <div className="text-sm text-gray-500">{result.description}</div>
                    </div>
                  </div>
                </Button>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No se encontraron resultados para "{query}"</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
