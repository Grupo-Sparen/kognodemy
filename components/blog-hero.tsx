export function BlogHero() {
  return (
    <section className="bg-gradient-to-br from-purple-900 to-pink-900 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Blog de{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Kognodemy
            </span>
          </h1>
          <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
            Descubre las últimas tendencias en Business Intelligence, consejos prácticos y casos de éxito de nuestros
            estudiantes
          </p>
        </div>
      </div>
    </section>
  )
}
