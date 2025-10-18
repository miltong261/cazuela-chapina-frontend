import { PlusIcon, TrashIcon } from '@heroicons/react/16/solid'
import { useEffect, useState } from 'react'
import { useAuth } from "../../context/AuthContext"
import { getRoles } from '../Roles/RolesService'
import { getSucursales } from '../Sucursales/SucursalesService'
import UsuarioForm from './UsuarioForm'
import { deleteUsuario, getUsuarios } from './UsuarioService'

export default function UsuariosComponent() {
  const { user } = useAuth()

  const [usuarios, setUsuarios] = useState([])
  const [roles, setRoles] = useState([])
  const [sucursales, setSucursales] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const [{ data: usuariosData }, { data: rolesData }, { data: sucursalesData }] = await Promise.all([
        getUsuarios(),
        getRoles(),
        getSucursales()
      ])
      setUsuarios(usuariosData)
      setRoles(rolesData)
      setSucursales(sucursalesData)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const handleDelete = async (id) => {
    if (!confirm('¿Seguro que quieres desactivar este usuario?')) return
    await deleteUsuario(id)
    loadData()
  }

  const handleOpenModal = (usuario = null) => {
    setEditing(usuario)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setEditing(null)
    setModalOpen(false)
  }

  if (loading) return <p className="text-center text-blue-600">Cargando usuarios...</p>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sky-800">Usuarios</h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 transition-all cursor-pointer"
        >
          <PlusIcon className="h-5 w-5"/>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {usuarios.map(u => (
          <div key={u.id} className={`border p-4 rounded-2xl shadow hover:shadow-lg transition-all
            ${u.activo ? 'bg-white border-sky-200' : 'bg-gray-100 border-gray-300'}
          `}>
            <h3 className="text-xl font-semibold text-sky-700">{u.nombre}</h3>
            <p className="text-gray-600">{u.email}</p>
            <p className="text-gray-600">Rol: {u.rol}</p>
            <p className="text-gray-600">Sucursal: {u.sucursal}</p>
            <p className={`mt-2 font-semibold ${u.activo ? 'text-green-600' : 'text-red-600'}`}>
              {u.activo ? 'Activo' : 'Inactivo'}
            </p>

            <div className="flex justify-end gap-2 mt-4">
              {user.id !== u.id && (
                <button
                  onClick={() => handleDelete(u.id)}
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

            <UsuarioForm
              selected={editing}
              roles={roles}
              sucursales={sucursales}
              onSaved={() => { handleCloseModal(); loadData() }}
              onCancel={handleCloseModal}
            />
          </div>
        </div>
      )}
    </div>
  )
}
