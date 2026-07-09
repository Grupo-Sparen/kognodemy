// Band de "empresas donde trabajan nuestros egresados" → aumenta la autoridad percibida.
// NOTA(negocio/legal): reemplazar por empresas reales y verificables donde trabajan egresados,
// idealmente con los logos oficiales (assets aún no disponibles; por ahora se muestran como texto).
const companies = ["BCP", "Interbank", "Alicorp", "Credicorp", "Rappi", "BBVA"]

export function GraduateCompanies() {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm font-semibold uppercase tracking-wider text-gray-500 mb-8">
          Nuestros egresados trabajan en
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {companies.map((company) => (
            <span key={company} className="text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors">
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
