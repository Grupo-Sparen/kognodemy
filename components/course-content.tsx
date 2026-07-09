import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, Clock, PlayCircle, Target, Sparkles } from "lucide-react"

interface Module {
  title: string
  duration: string
  outcome?: string
  lessons: string[]
}

interface CourseContentProps {
  modules: Module[]
  caseStudy?: string
}

export function CourseContent({ modules, caseStudy }: CourseContentProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contenido del Curso</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Preview de caso real (aplicabilidad inmediata) */}
        {caseStudy && (
          <div className="flex items-start gap-3 bg-purple-50 border border-purple-100 rounded-lg p-4 mb-6">
            <Sparkles className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-purple-900">Caso práctico incluido</p>
              <p className="text-sm text-purple-700">{caseStudy}</p>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {modules.map((module, index) => (
            <Collapsible key={index}>
              <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">{module.title}</h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {module.duration}
                    </div>
                  </div>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-4 pb-4">
                <div className="ml-11 space-y-3 pt-3">
                  {/* Lo que lograrás en este módulo */}
                  {module.outcome && (
                    <div className="flex items-start gap-2 text-sm">
                      <Target className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-700">
                        <span className="font-semibold text-gray-900">Lo que lograrás:</span> {module.outcome}
                      </p>
                    </div>
                  )}
                  <div className="space-y-2">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <div key={lessonIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                        <PlayCircle className="h-4 w-4 text-purple-500" />
                        <span>{lesson}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
