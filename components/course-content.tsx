import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, Clock, PlayCircle } from "lucide-react"

interface Module {
  title: string
  duration: string
  lessons: string[]
}

interface CourseContentProps {
  modules: Module[]
}

export function CourseContent({ modules }: CourseContentProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contenido del Curso</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {modules.map((module, index) => (
            <Collapsible key={index}>
              <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">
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
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-4 pb-4">
                <div className="ml-11 space-y-2">
                  {module.lessons.map((lesson, lessonIndex) => (
                    <div key={lessonIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                      <PlayCircle className="h-4 w-4 text-purple-500" />
                      <span>{lesson}</span>
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
