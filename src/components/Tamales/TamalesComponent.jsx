import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/16/solid'
import { useEffect, useState } from 'react'
import { NivelPicante, TipoEnvoltura, TipoMasa, TipoRelleno } from '../../helpers/enums'
import { deleteTamal, getTamales } from './TamalesService'
import TamalForm from './TamalForm'

export default function TamalesComponent() {
  const [tamales, setTamales] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const loadTamales = async () => {
    setLoading(true)
    try {
      const { data } = await getTamales()
      setTamales(data)
    } catch (error) {
      console.error('Error al cargar tamales:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTamales()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('¿Seguro que quieres desactivar este tamal?')) return
    await deleteTamal(id)
    loadTamales()
  }

  const handleOpenModal = (tamal = null) => {
    setEditing(tamal)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setEditing(null)
    setModalOpen(false)
  }

  if (loading) return <p className="text-center text-blue-600">Cargando tamales...</p>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sky-800">Tamales</h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 transition-all cursor-pointer"
        >
          <PlusIcon className="h-5 w-5"/>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tamales.map((tamal) => (
          <div
            key={tamal.id}
            className="bg-white border border-sky-100 p-4 rounded-2xl shadow hover:shadow-lg transition-all"
          >
            <h3 className="text-xl font-semibold text-sky-700">{tamal.nombre}</h3>
            <p className="text-gray-600">{tamal.descripcion || 'Sin descripción'}</p>

            <p className="mt-2 text-sm text-gray-700">
              <span className="font-semibold">Masa:</span> {TipoMasa[tamal.masa]} <br />
              <span className="font-semibold">Relleno:</span> {TipoRelleno[tamal.relleno]} <br />
              <span className="font-semibold">Envoltura:</span> {TipoEnvoltura[tamal.envoltura]} <br />
              <span className="font-semibold">Picante:</span> {NivelPicante[tamal.picante]}
            </p>

            <div className="mt-3 space-y-1">
              <p className="text-sky-800 font-semibold">Unidad: Q{tamal.precioUnidad}</p>
              <p className="text-sky-800 font-semibold">½ Docena: Q{tamal.precioMediaDocena}</p>
              <p className="text-sky-800 font-semibold">Docena: Q{tamal.precioDocena}</p>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => handleOpenModal(tamal)}
                className="bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600 cursor-pointer"
              >
                <PencilIcon className="h-5 w-5"/>
              </button>
              <button
                onClick={() => handleDelete(tamal.id)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 cursor-pointer"
              >
                <TrashIcon className="h-5 w-5"/>
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 relative animate-fadeIn">
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              ✕
            </button>

            <TamalForm
              selected={editing}
              onSaved={() => {
                handleCloseModal()
                loadTamales()
              }}
              onCancel={handleCloseModal}
            />
          </div>
        </div>
      )}
    </div>
  )
}
