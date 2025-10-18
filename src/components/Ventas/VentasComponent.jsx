import { EyeIcon, MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/16/solid"
import { useEffect, useState } from "react"
import { useAuth } from "../../context/AuthContext"
import { TipoPago, TipoVenta } from "../../helpers/enums"
import { getSucursales } from "../Sucursales/SucursalesService"
import VentaDetalle from "./VentaDetalle"
import VentaForm from "./VentaForm"
import { getVentas } from "./VentasService"

export default function VentasComponent() {
  const { user } = useAuth()

  const [sucursales, setSucursales] = useState([])
  const [loadingSucursales, setLoadingSucursales] = useState(false)
  const [ventas, setVentas] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [detalleOpen, setDetalleOpen] = useState(false)
  const [ventaSeleccionada, setVentaSeleccionada] = useState(null)
  const [sucursalSeleccionada, setSucursalSeleccionada] = useState("")

  const [fechaInicio, setFechaInicio] = useState(new Date().toISOString().slice(0, 10))
  const [fechaFin, setFechaFin] = useState(new Date().toISOString().slice(0, 10))

  const loadVentas = async () => {
    setLoading(true)
    try {
      const params = { fechaInicio, fechaFin }
      if (user.rol !== "Vendedor" && sucursalSeleccionada) {
        params.sucursalId = sucursalSeleccionada
      }
      const { data } = await getVentas(params)
      setVentas(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const loadSucursales = async () => {
    setLoadingSucursales(true)
    try {
      const { data } = await getSucursales()
      setSucursales(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoadingSucursales(false)
    }
  }

  useEffect(() => {
    loadVentas()
    if (user.rol !== "Vendedor") {
      loadSucursales()
    }
  }, [])

  const handleOpenModal = (venta = null) => {
    setEditing(venta)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setEditing(null)
    setModalOpen(false)
  }

  const handleVerDetalle = (venta) => {
    setVentaSeleccionada(venta)
    setDetalleOpen(true)
  }

  const handleCerrarDetalle = () => {
    setVentaSeleccionada(null)
    setDetalleOpen(false)
  }

  if (loading)
    return <p className="text-center text-blue-600">Cargando ventas...</p>

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sky-800">Ventas</h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 transition-all cursor-pointer"
        >
          <PlusIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-4 items-end">
        {user.rol !== "Vendedor" && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Sucursal</label>
            <select
              value={sucursalSeleccionada}
              onChange={(e) => setSucursalSeleccionada(e.target.value)}
              className="mt-1 block w-48 border border-gray-300 rounded p-2"
              disabled={loadingSucursales}
            >
              <option value="">Todas</option>
              {sucursales.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nombre}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700">Fecha Inicio</label>
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Fecha Fin</label>
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded p-2"
          />
        </div>

        <button
          onClick={loadVentas}
          className="bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 transition-all cursor-pointer"
        >
          <MagnifyingGlassIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto bg-white rounded-xl shadow p-4">
        <table className="w-full border text-sm">
          <thead className="bg-sky-100">
            <tr>
              <th className="p-2 border text-left">#</th>
              <th className="p-2 border text-left">Sucursal</th>
              <th className="p-2 border text-left">Cliente</th>
              <th className="p-2 border text-left">Fecha</th>
              <th className="p-2 border text-left">Tipo</th>
              <th className="p-2 border text-left">Total</th>
              <th className="p-2 border text-left">Pago</th>
              <th className="p-2 border text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {ventas.length > 0 ? (
              ventas.map((v) => (
                <tr key={v.id} className="border-b hover:bg-blue-50">
                  <td className="border p-2">{v.id}</td>
                  <td className="border p-2">{v.sucursal}</td>
                  <td className="border p-2">{v.clienteNombre}</td>
                  <td className="border p-2">
                    {new Date(v.fecha).toLocaleString("es-GT")}
                  </td>
                  <td className="border p-2">{TipoVenta[v.tipo] ?? "—"}</td>
                  <td className="border p-2 font-semibold">
                    Q{v.total?.toFixed(2)}
                  </td>
                  <td className="border p-2">{TipoPago[v.pago] ?? "—"}</td>
                  <td className="border p-2 text-center">
                    <button
                      onClick={() => handleVerDetalle(v)}
                      className="bg-sky-500 text-white px-3 py-1 rounded hover:bg-sky-600 cursor-pointer"
                    >
                      <EyeIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="p-3 text-center text-gray-500">
                  No hay registros
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-6 relative animate-fadeIn">
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              ✕
            </button>

            <VentaForm
              selected={editing}
              onSaved={() => {
                handleCloseModal()
                loadVentas()
              }}
              onCancel={handleCloseModal}
            />
          </div>
        </div>
      )}

      {/* Modal Detalle */}
      {detalleOpen && ventaSeleccionada && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-6 relative animate-fadeIn">
            <button
              onClick={handleCerrarDetalle}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              ✕
            </button>
            <VentaDetalle ventaId={ventaSeleccionada.id} onClose={handleCerrarDetalle} />
          </div>
        </div>
      )}
    </div>
  )
}
