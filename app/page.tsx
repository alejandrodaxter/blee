export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Blee
              </h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#como-funciona" className="text-gray-700 hover:text-indigo-600 transition">
                ¿Cómo funciona?
              </a>
              <a href="#sectores" className="text-gray-700 hover:text-indigo-600 transition">
                Sectores
              </a>
              <a href="/login" className="text-gray-700 hover:text-indigo-600 transition">
                Iniciar sesión
              </a>
              <a 
                href="/registro" 
                className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition shadow-lg hover:shadow-xl"
              >
                Registrarse
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Conecta con oportunidades
            <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              laborales inmediatas
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Blee conecta trabajadores con empresas que necesitan cubrir posiciones temporales 
            en sectores de alta rotación
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/registro?tipo=trabajador"
              className="bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 transition shadow-xl hover:shadow-2xl"
            >
              Busco trabajo
            </a>
            <a 
              href="/registro?tipo=empleador"
              className="bg-white text-indigo-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition border-2 border-indigo-600 shadow-xl"
            >
              Publico trabajo
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">500+</div>
              <div className="text-gray-600">Trabajadores activos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">200+</div>
              <div className="text-gray-600">Empresas confían en Blee</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">98%</div>
              <div className="text-gray-600">Satisfacción</div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">¿Cómo funciona?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-indigo-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Regístrate</h3>
              <p className="text-gray-600">
                Crea tu perfil como trabajador o empleador en menos de 2 minutos
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Conecta</h3>
              <p className="text-gray-600">
                Busca oportunidades o publica vacantes según tu sector
              </p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-pink-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Trabaja</h3>
              <p className="text-gray-600">
                Coordina directamente y comienza a trabajar el mismo día
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sectores */}
      <section id="sectores" className="py-20 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">Sectores principales</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Restaurantes', 'Eventos', 'Retail', 'Logística', 'Limpieza', 'Construcción', 'Seguridad', 'Más...'].map((sector) => (
              <div key={sector} className="bg-white p-6 rounded-2xl text-center hover:shadow-lg transition">
                <div className="text-3xl mb-2">🎯</div>
                <div className="font-semibold text-gray-900">{sector}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-white">
          <h2 className="text-4xl font-bold mb-6">
            ¿Listo para empezar?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Únete a cientos de trabajadores y empresas que ya confían en Blee
          </p>
          <a 
            href="/registro"
            className="bg-white text-indigo-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition inline-block shadow-xl"
          >
            Crear cuenta gratis
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Blee</h3>
          <p className="text-gray-400 mb-6">
            Conectando talento con oportunidades en Colombia
          </p>
          <div className="text-sm text-gray-500">
            © 2024 Blee. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}