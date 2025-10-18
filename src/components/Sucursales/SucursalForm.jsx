import { useEffect, useState } from 'react'
import toast from "react-hot-toast"
import { createSucursal, updateSucursal } from './SucursalesService'

export default function SucursalForm({ selected, onSaved, onCancel }) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    nombre: '',
    direccion: '',
    telefono: ''
  })

  useEffect(() => {
    if (selected) setForm(selected)
  }, [selected])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)

    try {
      if (selected) await updateSucursal(selected.id, form)
      else await createSucursal(form)
      
      toast.success(`Sucursal ${selected ? "actualizada" : "guardada"} correctamente`)
      onSaved()
    } catch (err) {
      toast.error(`Error ${selected ? "actualizando" : "registrando"} sucursal`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-sky-700 mb-4">
        {selected ? 'Editar Sucursal' : 'Nueva Sucursal'}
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
          <label className="block text-gray-700">Dirección</label>
          <input
            type="text"
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block text-gray-700">Teléfono</label>
          <input
            type="text"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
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
