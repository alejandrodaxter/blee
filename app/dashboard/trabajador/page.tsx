'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function DashboardTrabajador() {
  const router = useRouter()
  const [usuario, setUsuario] = useState<any>(null)

  useEffect(() => {
    const usuarioData = localStorage.getItem('usuario')
    if (!usuarioData) {
      router.push('/login')
      return
    }
    setUsuario(JSON.parse(usuarioData))
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('usuario')
    router.push('/')
  }

  if (!usuario) return <div>Cargando...</div>

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Blee</h1>
          <button
            onClick={handleLogout}
            className="text-gray-600 hover:text-indigo-600"
          >
            Cerrar sesión
          </button>
        </div>
      </nav>

      {/* Contenido */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold mb-2">
            ¡Hola, {usuario.nombre}! 👋
          </h2>
          <p className="text-gray-600">Bienvenido a tu panel de trabajador</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="text-4xl mb-2">💼</div>
            <div className="text-2xl font-bold">0</div>
            <div className="text-gray-600">Aplicaciones</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="text-4xl mb-2">⭐</div>
            <div className="text-2xl font-bold">{usuario.calificacion}</div>
            <div className="text-gray-600">Calificación</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="text-4xl mb-2">🎯</div>
            <div className="text-2xl font-bold">0</div>
            <div className="text-gray-600">Trabajos completados</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-bold mb-4">Trabajos disponibles</h3>
          <p className="text-gray-500 text-center py-8">
            Próximamente verás trabajos disponibles aquí...
          </p>
        </div>
      </div>
    </div>
  )
}