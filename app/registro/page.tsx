'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Registro() {
  const router = useRouter()
  const [tipo, setTipo] = useState<'trabajador' | 'empleador' | null>(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    ubicacion: '',
    descripcion: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
        console.log('Enviando a Supabase:', { ...formData, tipo: tipo, calificacion: 0 })

      // Insertar en la tabla usuarios
      const { data, error } = await supabase
  .from('usuarios')
  .insert([
    {
      nombre: formData.nombre.trim(),
      email: formData.email.trim().toLowerCase(),
      telefono: formData.telefono.trim(),
      ubicacion: formData.ubicacion.trim(),
      descripcion: formData.descripcion.trim(),
      tipo: tipo,
      calificacion: 0
    }
  ])
  .select()

      if (error) throw error

      alert('¡Registro exitoso!')
      router.push('/login')
    } catch (error: any) {
      alert('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Paso 1: Selección de tipo de usuario
  if (!tipo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">¡Únete a Blee!</h1>
            <p className="text-gray-600">Selecciona cómo quieres usar la plataforma</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Opción Trabajador */}
            <button
              onClick={() => setTipo('trabajador')}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition border-2 border-transparent hover:border-indigo-500 text-left"
            >
              <div className="text-5xl mb-4">👷</div>
              <h2 className="text-2xl font-bold mb-2">Soy Trabajador</h2>
              <p className="text-gray-600 mb-4">
                Busco oportunidades laborales temporales en diferentes sectores
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>✓ Acceso a cientos de ofertas</li>
                <li>✓ Trabaja cuando quieras</li>
                <li>✓ Construye tu reputación</li>
              </ul>
            </button>

            {/* Opción Empresa */}
            <button
              onClick={() => setTipo('empleador')}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition border-2 border-transparent hover:border-purple-500 text-left"
            >
              <div className="text-5xl mb-4">🏢</div>
              <h2 className="text-2xl font-bold mb-2">Soy Empresa</h2>
              <p className="text-gray-600 mb-4">
                Necesito personal temporal para cubrir necesidades inmediatas
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>✓ Publica ofertas en minutos</li>
                <li>✓ Encuentra personal calificado</li>
                <li>✓ Sin contratos complicados</li>
              </ul>
            </button>
          </div>

          <div className="text-center mt-8">
            <a href="/" className="text-indigo-600 hover:underline">
              ← Volver al inicio
            </a>
          </div>
        </div>
      </div>
    )
  }

  // Paso 2: Formulario de registro
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Registro como {tipo === 'trabajador' ? 'Trabajador' : 'empleador'}
          </h1>
          <button 
            onClick={() => setTipo(null)}
            className="text-sm text-indigo-600 hover:underline"
          >
            ← Cambiar tipo de cuenta
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {tipo === 'empleador' ? 'Nombre de la empresa' : 'Nombre completo'}
            </label>
            <input
              type="text"
              name="nombre"
              required
              value={formData.nombre}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder={tipo === 'empleador' ? 'Ej: Restaurante El Buen Sabor' : 'Ej: Juan Pérez'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Teléfono
            </label>
            <input
              type="tel"
              name="telefono"
              required
              value={formData.telefono}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="3001234567"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ubicación
            </label>
            <input
              type="text"
              name="ubicacion"
              required
              value={formData.ubicacion}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ej: Bogotá, Chapinero"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {tipo === 'empleador' ? 'Descripción del negocio' : 'Sobre ti'}
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder={tipo === 'empleador' ? 'Ej: Restaurante de comida italiana...' : 'Ej: Experiencia en mesería, atención al cliente...'}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? 'Registrando...' : 'Crear cuenta'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-gray-600">¿Ya tienes cuenta? </span>
          <a href="/login" className="text-indigo-600 hover:underline font-semibold">
            Inicia sesión
          </a>
        </div>
      </div>
    </div>
  )
}