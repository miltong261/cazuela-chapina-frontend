import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/16/solid'
import { useEffect, useState } from 'react'
import { getBebidas } from '../Bebidas/BebidasService'
import { getTamales } from '../Tamales/TamalesService'
import ComboForm from './ComboForm'
import { deleteCombo, getCombos } from './CombosService'

export default function CombosComponent() {
  const [combos, setCombos] = useState([])
  const [tamales, setTamales] = useState([])
  const [bebidas, setBebidas] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const [comboRes, tamalRes, bebidaRes] = await Promise.all([
        getCombos(),
        getTamales(),
        getBebidas()
      ])
      setCombos(comboRes.data)
      setTamales(tamalRes.data)
      setBebidas(bebidaRes.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('¿Seguro que quieres desactivar este combo?')) return
    await deleteCombo(id)
    loadData()
  }

  const handleOpenModal = (combo = null) => {
    setEditing(combo)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setEditing(null)
    setModalOpen(false)
  }

  if (loading) return <p className="text-center text-blue-600">Cargando combos...</p>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sky-800">Combos</h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 transition-all cursor-pointer"
        >
          <PlusIcon className="h-5 w-5"/>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {combos.map(combo => (
          <div key={combo.id} className="bg-white border border-sky-100 p-4 rounded-2xl shadow hover:shadow-lg transition-all">
            <h3 className="text-xl font-semibold text-sky-700">{combo.nombre}</h3>
            <p className="text-gray-600">{combo.descripcion || 'Sin descripción'}</p>
            {combo.esEstacional && <p className="text-amber-700 font-semibold">{combo.descripcionEstacional || 'Estacional'}</p>}
            <p className="mt-2 text-gray-700 font-semibold">Precio: Q{combo.precio}</p>

            <div className="mt-3">
              <p className="font-semibold text-gray-700">Tamales:</p>
              <ul className="list-disc list-inside text-gray-600">
                {combo.tamales.map(t => (
                  <li key={t.tamalId}>
                    {t.nombre} — {t.cantidad} {t.presentacion === 0 ? 'unidad(s)' : t.presentacion === 1 ? 'media docena' : 'docena'}
                  </li>
                ))}
              </ul>

              <p className="font-semibold text-gray-700 mt-2">Bebidas:</p>
              <ul className="list-disc list-inside text-gray-600">
                {combo.bebidas.map(b => (
                  <li key={b.bebidaId}>
                    {b.nombre} — {b.cantidad} {b.presentacion === 0 ? 'Vaso 12oz' : 'Jarro 1L'}
                  </li>
                ))}
              </ul>

              {combo.extras && combo.extras.length > 0 && (
                <div className="mt-2">
                  <p className="font-semibold text-gray-700">Extras:</p>
                  <ul className="list-disc list-inside text-gray-600">
                    {combo.extras.map((e, idx) => (
                      <li key={idx}>{e.nombre} — {e.cantidad}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => handleOpenModal(combo)}
                className="bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600 cursor-pointer"
              >
                <PencilIcon className="h-5 w-5"/>
              </button>
              <button
                onClick={() => handleDelete(combo.id)}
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
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-6 relative animate-fadeIn">
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            <ComboForm
              selected={editing}
              tamales={tamales}
              bebidas={bebidas}
              onSaved={() => { handleCloseModal(); loadData() }}
              onCancel={handleCloseModal}
            />
          </div>
        </div>
      )}
    </div>
  )
}
