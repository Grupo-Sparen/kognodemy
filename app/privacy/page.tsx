import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Política de Privacidad</h1>
          <p className="text-xl text-gray-600">Última actualización: 1 de enero de 2024</p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>1. Información que Recopilamos</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>Recopilamos la siguiente información cuando utiliza nuestros servicios:</p>
              <ul className="list-disc pl-6 mt-4">
                <li>
                  <strong>Información personal:</strong> Nombre, correo electrónico, teléfono, información de pago
                </li>
                <li>
                  <strong>Información de uso:</strong> Progreso del curso, tiempo de estudio, interacciones con el
                  contenido
                </li>
                <li>
                  <strong>Información técnica:</strong> Dirección IP, tipo de navegador, dispositivo utilizado
                </li>
                <li>
                  <strong>Cookies:</strong> Para mejorar la experiencia del usuario y analizar el uso del sitio
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Cómo Utilizamos su Información</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>Utilizamos su información para:</p>
              <ul className="list-disc pl-6 mt-4">
                <li>Proporcionar y mejorar nuestros servicios educativos</li>
                <li>Procesar pagos y gestionar su cuenta</li>
                <li>Comunicarnos con usted sobre su progreso y actualizaciones</li>
                <li>Personalizar su experiencia de aprendizaje</li>
                <li>Enviar certificados y credenciales</li>
                <li>Cumplir con obligaciones legales</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. Compartir Información</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>No vendemos ni alquilamos su información personal. Podemos compartir información en estos casos:</p>
              <ul className="list-disc pl-6 mt-4">
                <li>Con proveedores de servicios que nos ayudan a operar la plataforma</li>
                <li>Para cumplir con requisitos legales o órdenes judiciales</li>
                <li>Para proteger nuestros derechos y la seguridad de nuestros usuarios</li>
                <li>En caso de fusión, adquisición o venta de activos (con previo aviso)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>4. Seguridad de los Datos</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>Implementamos medidas de seguridad técnicas y organizativas para proteger su información:</p>
              <ul className="list-disc pl-6 mt-4">
                <li>Encriptación SSL/TLS para todas las transmisiones de datos</li>
                <li>Almacenamiento seguro en servidores protegidos</li>
                <li>Acceso limitado solo al personal autorizado</li>
                <li>Monitoreo regular de seguridad y auditorías</li>
                <li>Copias de seguridad regulares</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>5. Sus Derechos</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>Usted tiene los siguientes derechos respecto a su información personal:</p>
              <ul className="list-disc pl-6 mt-4">
                <li>
                  <strong>Acceso:</strong> Solicitar una copia de la información que tenemos sobre usted
                </li>
                <li>
                  <strong>Rectificación:</strong> Corregir información inexacta o incompleta
                </li>
                <li>
                  <strong>Eliminación:</strong> Solicitar la eliminación de su información personal
                </li>
                <li>
                  <strong>Portabilidad:</strong> Recibir sus datos en un formato estructurado
                </li>
                <li>
                  <strong>Oposición:</strong> Oponerse al procesamiento de sus datos para ciertos fines
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>6. Cookies y Tecnologías Similares</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>Utilizamos cookies para:</p>
              <ul className="list-disc pl-6 mt-4">
                <li>Mantener su sesión activa</li>
                <li>Recordar sus preferencias</li>
                <li>Analizar el uso del sitio web</li>
                <li>Personalizar el contenido</li>
                <li>Mejorar la seguridad</li>
              </ul>
              <p className="mt-4">
                Puede configurar su navegador para rechazar cookies, aunque esto puede afectar la funcionalidad del
                sitio.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>7. Retención de Datos</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>Conservamos su información personal durante:</p>
              <ul className="list-disc pl-6 mt-4">
                <li>El tiempo que mantenga su cuenta activa</li>
                <li>El período necesario para proporcionar nuestros servicios</li>
                <li>El tiempo requerido por obligaciones legales</li>
                <li>Un período razonable para resolver disputas</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>8. Transferencias Internacionales</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Sus datos pueden ser transferidos y procesados en países fuera de su jurisdicción. Nos aseguramos de que
                estas transferencias cumplan con las leyes de protección de datos aplicables.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>9. Cambios a esta Política</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Podemos actualizar esta política de privacidad ocasionalmente. Le notificaremos sobre cambios
                significativos por correo electrónico o mediante un aviso en nuestro sitio web.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>10. Contacto</CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <p>
                Si tiene preguntas sobre esta política de privacidad o desea ejercer sus derechos, contáctenos:
                <br />
                Email: privacy@kognodemy.com
                <br />
                Teléfono: +51 999 999 999
                <br />
                Dirección: Plataforma 100% Virtual
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
