import { useEffect, useState } from 'react'
import toast from "react-hot-toast"
import { createUsuario } from './UsuarioService'

export default function UsuarioForm({ selected, roles, sucursales, onSaved, onCancel }) {
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    nombre: '',
    email: '',
    rolId: '',
    sucursalId: ''
  })

  useEffect(() => {
    if (selected) setForm({ ...selected })
  }, [selected])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)

    try {
      await createUsuario(form)
      toast.success(`Usuario ${selected ? "actualizado" : "registrado"} correctamente`)
      onSaved()
    } catch (err) {
      toast.error(`Error ${selected ? "actualizando" : "registrando"} usuario`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-sky-700 mb-4">
        {selected ? 'Editar Usuario' : 'Nuevo Usuario'}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700">Nombre</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block text-gray-700">Rol</label>
          <select
            name="rolId"
            value={form.rolId}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2"
          >
            <option value="">-- Seleccionar --</option>
            {roles.map(r => (
              <option key={r.id} value={r.id}>{r.nombre}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700">Sucursal</label>
          <select
            name="sucursalId"
            value={form.sucursalId}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2"
          >
            <option value="">-- Seleccionar --</option>
            {sucursales.map(s => (
              <option key={s.id} value={s.id}>{s.nombre}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 rounded-lg text-white cursor-pointer transition 
            ${loading 
              ? 'bg-sky-400 cursor-not-allowed opacity-70' 
              : 'bg-sky-700 hover:bg-sky-800'
            }`}
        >
          {selected ? 'Actualizar' : 'Registrar'}
        </button>
      </div>
    </form>
  )
}
