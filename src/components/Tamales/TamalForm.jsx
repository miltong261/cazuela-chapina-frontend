import { useEffect, useState } from 'react'
import toast from "react-hot-toast"
import { NivelPicante, TipoEnvoltura, TipoMasa, TipoRelleno } from '../../helpers/enums'
import { createTamal, updateTamal } from './TamalesService'

export default function TamalForm({ selected, onSaved, onCancel }) {
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    masa: 0,
    relleno: 0,
    envoltura: 0,
    picante: 0,
    precioUnidad: '',
    precioMediaDocena: '',
    precioDocena: ''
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

    const payload = {
      ...form,
      masa: Number(form.masa),
      relleno: Number(form.relleno),
      envoltura: Number(form.envoltura),
      picante: Number(form.picante),
      precioUnidad: Number(form.precioUnidad),
      precioMediaDocena: Number(form.precioMediaDocena),
      precioDocena: Number(form.precioDocena),
    }

    setLoading(true)

    try {
      if (selected) await updateTamal(selected.id, payload)
      else await createTamal(payload)
      toast.success(`Tamal ${selected ? "actualizado" : "registrado"} correctamente`)
      onSaved()
    } catch (err) {
      toast.error(`Error ${selected ? "actualizando" : "registrando"} tamal`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-sky-700 mb-4">
        {selected ? 'Editar Tamal' : 'Nuevo Tamal'}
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
          <label className="block text-gray-700">Descripción</label>
          <input
            type="text"
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block text-gray-700">Masa</label>
          <select
            name="masa"
            value={form.masa}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          >
            {Object.entries(TipoMasa).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700">Relleno</label>
          <select
            name="relleno"
            value={form.relleno}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          >
            {Object.entries(TipoRelleno).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700">Envoltura</label>
          <select
            name="envoltura"
            value={form.envoltura}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          >
            {Object.entries(TipoEnvoltura).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700">Picante</label>
          <select
            name="picante"
            value={form.picante}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          >
            {Object.entries(NivelPicante).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700">Precio Unidad</label>
          <input
            type="number"
            name="precioUnidad"
            value={form.precioUnidad}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block text-gray-700">Precio ½ Docena</label>
          <input
            type="number"
            name="precioMediaDocena"
            value={form.precioMediaDocena}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block text-gray-700">Precio Docena</label>
          <input
            type="number"
            name="precioDocena"
            value={form.precioDocena}
            onChange={handleChange}
            required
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
