import { useEffect, useState } from 'react'
import toast from "react-hot-toast"
import { Endulzante, TipoBebida, Topping } from '../../helpers/enums'
import { createBebida, updateBebida } from './BebidasService'

export default function BebidaForm({ selected, onSaved, onCancel }) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    tipo: 0,
    endulzante: 0,
    toppings: [],
    precioVaso: '',
    precioJarro: ''
  })

  useEffect(() => {
    if (selected) setForm(selected)
  }, [selected])

  const handleChange = (e) => {
    const { name, value, type, checked, options } = e.target
    if (name === 'toppings') {
      const selectedOptions = Array.from(options)
        .filter(o => o.selected)
        .map(o => Number(o.value))
      setForm({ ...form, toppings: selectedOptions })
    } else {
      setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const payload = {
      ...form,
      tipo: Number(form.tipo),
      endulzante: Number(form.endulzante),
      precioVaso: Number(form.precioVaso),
      precioJarro: Number(form.precioJarro),
    }

    setLoading(true)

    try {
      if (selected) await updateBebida(selected.id, payload)
      else await createBebida(payload)
      toast.success(`Bebida ${selected ? "actualizada" : "registrada"} correctamente`)
      onSaved()
    } catch (err) {
      toast.error(`Error ${selected ? "actualizando" : "registrando"} bebida`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-sky-700 mb-4">
        {selected ? 'Editar Bebida' : 'Nueva Bebida'}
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
          <label className="block text-gray-700">Tipo</label>
          <select
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          >
            {Object.entries(TipoBebida).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700">Endulzante</label>
          <select
            name="endulzante"
            value={form.endulzante}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          >
            {Object.entries(Endulzante).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Toppings</label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(Topping).map(([key, label]) => (
              <label
                key={key}
                className={`px-3 py-1 border rounded-full cursor-pointer text-sm transition
                  ${form.toppings.includes(Number(key))
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-sky-100'}
                `}
              >
                <input
                  type="checkbox"
                  name="toppings"
                  value={key}
                  checked={form.toppings.includes(Number(key))}
                  onChange={() => {
                    const current = [...form.toppings]
                    if (current.includes(Number(key))) {
                      setForm({ ...form, toppings: current.filter(i => i !== Number(key)) })
                    } else {
                      setForm({ ...form, toppings: [...current, Number(key)] })
                    }
                  }}
                  className="hidden"
                />
                {label}
              </label>
            ))}
          </div>
        </div>


        <div>
          <label className="block text-gray-700">Precio Vaso</label>
          <input
            type="number"
            name="precioVaso"
            value={form.precioVaso}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block text-gray-700">Precio Jarro</label>
          <input
            type="number"
            name="precioJarro"
            value={form.precioJarro}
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
