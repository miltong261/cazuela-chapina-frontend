import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/16/solid'
import { useEffect, useState } from 'react'
import { useAuth } from "../../context/AuthContext"
import { deleteSucursal, getSucursales } from './SucursalesService'
import SucursalForm from './SucursalForm'

export default function SucursalesComponent() {
  const { user } = useAuth()

  const [sucursales, setSucursales] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const loadSucursales = async () => {
    setLoading(true)
    try {
      const { data } = await getSucursales()
      setSucursales(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSucursales()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('¿Seguro que quieres desactivar esta sucursal?')) return
    await deleteSucursal(id)
    loadSucursales()
  }

  const handleOpenModal = (sucursal = null) => {
    setEditing(sucursal)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setEditing(null)
    setModalOpen(false)
  }

  if (loading) return <p className="text-center text-blue-600">Cargando sucursales...</p>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sky-800">Sucursales</h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 transition-all cursor-pointer"
        >
          <PlusIcon className="h-5 w-5"/>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sucursales.map(s => (
          <div key={s.id} className={`border p-4 rounded-2xl shadow hover:shadow-lg transition-all
            ${s.activo ? 'bg-white border-sky-200' : 'bg-gray-100 border-gray-300'}
          `}>
            <h3 className="text-xl font-semibold text-sky-700">{s.nombre}</h3>
            {s.direccion && <p className="text-gray-600">{s.direccion}</p>}
            {s.telefono && <p className="text-gray-600">Tel: {s.telefono}</p>}
            <p className={`mt-2 font-semibold ${s.activo ? 'text-green-600' : 'text-red-600'}`}>
              {s.activo ? 'Activa' : 'Inactiva'}
            </p>

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => handleOpenModal(s)}
                className="bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600 cursor-pointer"
              >
                <PencilIcon className="h-5 w-5"/>
              </button>
              {user.sucursalId !== s.id && (
              <button
                onClick={() => handleDelete(s.id)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 cursor-pointer"
              >
                <TrashIcon className="h-5 w-5"/>
              </button>
              )}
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

            <SucursalForm
              selected={editing}
              onSaved={() => { handleCloseModal(); loadSucursales() }}
              onCancel={handleCloseModal}
            />
          </div>
        </div>
      )}
    </div>
  )
}
