import { useEffect, useState } from 'react'
import toast from "react-hot-toast"
import { createCombo, updateCombo } from './CombosService'

export default function ComboForm({ selected, tamales, bebidas, onSaved, onCancel }) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    esEstacional: false,
    descripcionEstacional: '',
    tamales: [],
    bebidas: [],
    extras: [],
    precio: ''
  })

  useEffect(() => {
    if (selected) {
      setForm({
        nombre: selected.nombre,
        descripcion: selected.descripcion,
        esEstacional: selected.esEstacional,
        descripcionEstacional: selected.descripcionEstacional || '',
        precio: selected.precio,
        tamales: selected.tamales.map(t => ({
          tamalId: t.tamalId,
          cantidad: t.cantidad,
          presentacion: t.presentacion
        })),
        bebidas: selected.bebidas.map(b => ({
          bebidaId: b.bebidaId,
          cantidad: b.cantidad,
          presentacion: b.presentacion
        })),
        extras: selected.extras?.map(e => ({
          nombre: e.nombre,
          cantidad: e.cantidad
        })) || []
      })
    }
  }, [selected])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const handleItemChange = (id, field, type, isTamal = true, e) => {
    const value = type === 'number' ? Number(e.target.value) : e.target.value
    const listName = isTamal ? 'tamales' : 'bebidas'

    setForm({
      ...form,
      [listName]: form[listName].map(item =>
        item[isTamal ? 'tamalId' : 'bebidaId'] === id
          ? { ...item, [field]: value }
          : item
      )
    })
  }

  const handleAddItem = (id, isTamal = true) => {
    const listName = isTamal ? 'tamales' : 'bebidas'
    if (!form[listName].some(item => item[isTamal ? 'tamalId' : 'bebidaId'] === id)) {
      setForm({
        ...form,
        [listName]: [...form[listName], { [isTamal ? 'tamalId' : 'bebidaId']: id, cantidad: 1, presentacion: 0 }]
      })
    }
  }

  const handleRemoveItem = (id, isTamal = true) => {
    const listName = isTamal ? 'tamales' : 'bebidas'
    setForm({
      ...form,
      [listName]: form[listName].filter(item => item[isTamal ? 'tamalId' : 'bebidaId'] !== id)
    })
  }

  const handleExtraChange = (index, field, value) => {
    setForm({
      ...form,
      extras: form.extras.map((e, i) => i === index ? { ...e, [field]: value } : e)
    })
  }

  const handleAddExtra = () => {
    setForm({
      ...form,
      extras: [...form.extras, { nombre: '', cantidad: 1 }]
    })
  }

  const handleRemoveExtra = (index) => {
    setForm({
      ...form,
      extras: form.extras.filter((_, i) => i !== index)
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true);

    try {
      const payload = { ...form, precio: Number(form.precio) }
      if (selected) await updateCombo(selected.id, payload)
      else await createCombo(payload)
      toast.success(`Combo ${selected ? "actualizado" : "registrado"} correctamente`)
      onSaved()
    } catch (err) {
      toast.error(`Error ${selected ? "actualizando" : "registrando"} combo`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-sky-700 mb-4">{selected ? 'Editar Combo' : 'Nuevo Combo'}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700">Nombre</label>
          <input type="text" name="nombre" value={form.nombre} onChange={handleChange} required className="w-full border rounded-lg p-2" />
        </div>

        <div>
          <label className="block text-gray-700">Descripción</label>
          <input type="text" name="descripcion" value={form.descripcion} onChange={handleChange} className="w-full border rounded-lg p-2" />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="esEstacional" checked={form.esEstacional} onChange={handleChange} />
          <label className="text-gray-700">Es Estacional</label>
        </div>

        {form.esEstacional && (
          <div>
            <label className="block text-gray-700">Descripción Estacional</label>
            <input type="text" name="descripcionEstacional" value={form.descripcionEstacional} onChange={handleChange} className="w-full border rounded-lg p-2" />
          </div>
        )}

        <div>
          <label className="block text-gray-700 mb-1">Tamales</label>
          <div className="flex flex-wrap gap-2">
            {tamales.map(t => {
              const selectedItem = form.tamales.find(item => item.tamalId === t.id)
              return (
                <div key={t.id} className="border rounded p-2 flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span>{t.nombre}</span>
                    {selectedItem ? (
                      <button type="button" className="text-red-600" onClick={() => handleRemoveItem(t.id, true)}>X</button>
                    ) : (
                      <button type="button" className="text-green-600" onClick={() => handleAddItem(t.id, true)}>+</button>
                    )}
                  </div>
                  {selectedItem && (
                    <div className="flex gap-2">
                      <input type="number" min={1} value={selectedItem.cantidad} onChange={e => handleItemChange(t.id, 'cantidad', 'number', true, e)} className="w-16 border rounded p-1" />
                      <select value={selectedItem.presentacion} onChange={e => handleItemChange(t.id, 'presentacion', 'number', true, e)} className="border rounded p-1">
                        <option value={0}>Unidad</option>
                        <option value={1}>Media docena</option>
                        <option value={2}>Docena</option>
                      </select>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Bebidas</label>
          <div className="flex flex-wrap gap-2">
            {bebidas.map(b => {
              const selectedItem = form.bebidas.find(item => item.bebidaId === b.id)
              return (
                <div key={b.id} className="border rounded p-2 flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span>{b.nombre}</span>
                    {selectedItem ? (
                      <button type="button" className="text-red-600" onClick={() => handleRemoveItem(b.id, false)}>X</button>
                    ) : (
                      <button type="button" className="text-green-600" onClick={() => handleAddItem(b.id, false)}>+</button>
                    )}
                  </div>
                  {selectedItem && (
                    <div className="flex gap-2">
                      <input type="number" min={1} value={selectedItem.cantidad} onChange={e => handleItemChange(b.id, 'cantidad', 'number', false, e)} className="w-16 border rounded p-1" />
                      <select value={selectedItem.presentacion} onChange={e => handleItemChange(b.id, 'presentacion', 'number', false, e)} className="border rounded p-1">
                        <option value={0}>Vaso 12oz</option>
                        <option value={1}>Jarro 1L</option>
                      </select>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Extras</label>
          {form.extras.map((e, idx) => (
            <div key={idx} className="flex gap-2 mb-1">
              <input
                type="text"
                placeholder="Nombre extra"
                value={e.nombre}
                onChange={ev => handleExtraChange(idx, 'nombre', ev.target.value)}
                className="border rounded p-1 flex-1"
              />
              <input
                type="number"
                min={1}
                value={e.cantidad}
                onChange={ev => handleExtraChange(idx, 'cantidad', Number(ev.target.value))}
                className="border rounded p-1 w-20"
              />
              <button type="button" onClick={() => handleRemoveExtra(idx)} className="text-red-600">X</button>
            </div>
          ))}
          <button type="button" onClick={handleAddExtra} className="text-green-600 mt-1">+ Añadir extra</button>
        </div>

        <div>
          <label className="block text-gray-700">Precio</label>
          <input type="number" name="precio" value={form.precio} onChange={handleChange} required className="w-full border rounded-lg p-2" />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer">Cancelar</button>
        <button 
          type="submit" 
          disabled={loading}
          className={`px-4 py-2 rounded-lg text-white cursor-pointer transition 
            ${loading 
              ? 'bg-sky-400 cursor-not-allowed opacity-70' 
              : 'bg-sky-700 hover:bg-sky-800'
            }`}
        >{
          selected ? 'Actualizar' : 'Registrar'}
        </button>
      </div>
    </form>
  )
}
