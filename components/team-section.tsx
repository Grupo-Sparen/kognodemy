import { Card, CardContent } from "@/components/ui/card"
import { Linkedin, Twitter, Mail, BriefcaseBusiness } from "lucide-react"

const teamMembers = [
  {
    name: "Ana García",
    role: "Directora Académica",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
    bio: "Especialista en Business Intelligence con más de 10 años de experiencia en empresas Fortune 500.",
    skills: ["Power BI", "Data Analytics", "Leadership"],
    social: {
      linkedin: "#",
      twitter: "#",
      email: "ana@kognodemy.com",
    },
  },
  {
    name: "Carlos Mendoza",
    role: "Instructor Senior",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    bio: "Experto en visualización de datos y storytelling con amplia experiencia en consultoría.",
    skills: ["Data Storytelling", "Visualization", "Consulting"],
    social: {
      linkedin: "#",
      twitter: "#",
      email: "carlos@kognodemy.com",
    },
  },
  {
    name: "María Rodriguez",
    role: "Coordinadora de Estudiantes",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    bio: "Especialista en experiencia del estudiante y desarrollo de programas educativos.",
    skills: ["Student Success", "Program Development", "Support"],
    social: {
      linkedin: "#",
      twitter: "#",
      email: "maria@kognodemy.com",
    },
  },
]

export function TeamSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestro Equipo</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Profesionales apasionados comprometidos con tu éxito educativo
          </p>
          <div className="inline-flex items-center gap-2 mt-4 bg-green-100 text-green-700 rounded-full px-4 py-1.5 text-sm font-medium">
            <BriefcaseBusiness className="h-4 w-4" />
            Equipo activo en el mercado • No solo enseñamos, aplicamos
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="relative mb-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-purple-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm mb-4">{member.bio}</p>

                <div className="flex justify-center space-x-3">
                  <a href={member.social.linkedin} className="text-gray-400 hover:text-blue-600 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href={member.social.twitter} className="text-gray-400 hover:text-blue-400 transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href={`mailto:${member.social.email}`}
                    className="text-gray-400 hover:text-purple-600 transition-colors"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
