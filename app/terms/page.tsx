import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Términos y Condiciones</h1>
          <p className="text-xl text-gray-600">Última actualización: 1 de enero de 2024</p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>1. Aceptación de los Términos</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Al acceder y utilizar los servicios de Kognodemy, usted acepta estar sujeto a estos términos y
                condiciones de uso. Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestros
                servicios.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Descripción del Servicio</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Kognodemy es una plataforma educativa que ofrece cursos especializados en Business Intelligence,
                específicamente en Power BI y análisis de datos. Nuestros servicios incluyen:
              </p>
              <ul className="list-disc pl-6 mt-4">
                <li>Cursos en línea con metodología práctica</li>
                <li>Certificaciones oficiales</li>
                <li>Soporte técnico y académico</li>
                <li>Acceso a materiales educativos</li>
                <li>Comunidad de estudiantes</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. Registro y Cuenta de Usuario</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Para acceder a nuestros cursos, debe crear una cuenta proporcionando información precisa y completa.
              </p>
              <ul className="list-disc pl-6 mt-4">
                <li>Debe ser mayor de 18 años para registrarse</li>
                <li>Es responsable de mantener la confidencialidad de su cuenta</li>
                <li>Debe notificar inmediatamente cualquier uso no autorizado</li>
                <li>Una persona puede tener solo una cuenta activa</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>4. Pagos y Reembolsos</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Los pagos se procesan de forma segura a través de nuestros proveedores de pago autorizados. Nuestra
                política de reembolsos es la siguiente:
              </p>
              <ul className="list-disc pl-6 mt-4">
                <li>Reembolso completo dentro de los primeros 7 días del curso</li>
                <li>No se otorgan reembolsos después de completar el 25% del curso</li>
                <li>Los reembolsos se procesan en 5-10 días hábiles</li>
                <li>Las promociones y descuentos no son acumulables</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>5. Propiedad Intelectual</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Todo el contenido de los cursos, incluyendo videos, materiales, ejercicios y evaluaciones, es propiedad
                exclusiva de Kognodemy y está protegido por derechos de autor.
              </p>
              <ul className="list-disc pl-6 mt-4">
                <li>No puede compartir, distribuir o reproducir el contenido</li>
                <li>El acceso es personal e intransferible</li>
                <li>Prohibida la grabación o captura de pantalla del contenido</li>
                <li>Uso exclusivo para fines educativos personales</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>6. Conducta del Usuario</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>Los usuarios se comprometen a:</p>
              <ul className="list-disc pl-6 mt-4">
                <li>Utilizar la plataforma de manera responsable y ética</li>
                <li>No interferir con el funcionamiento de la plataforma</li>
                <li>Respetar a otros estudiantes e instructores</li>
                <li>No utilizar la plataforma para actividades ilegales</li>
                <li>Mantener un ambiente de aprendizaje positivo</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>7. Limitación de Responsabilidad</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Kognodemy no será responsable por daños indirectos, incidentales o consecuentes que puedan surgir del
                uso de nuestros servicios. Nuestra responsabilidad se limita al monto pagado por el curso.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>8. Modificaciones</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios serán efectivos
                inmediatamente después de su publicación en nuestro sitio web.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>9. Contacto</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Si tiene preguntas sobre estos términos y condiciones, puede contactarnos en:
                <br />
                Email: legal@kognodemy.com
                <br />
                Teléfono: +51 999 999 999
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
