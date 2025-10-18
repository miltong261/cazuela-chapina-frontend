import { PlusIcon } from "@heroicons/react/16/solid";
import { useEffect, useState } from "react";
import { CategoriasInventario, UnidadMedida } from "../../helpers/enums";
import InventarioForm from "./InventarioForm";
import InventarioMovimientoForm from "./InventarioMovimientoForm";
import InventarioMovimientoHistorial from "./InventarioMovimientoHistorial";
import { getInventario } from "./InventarioService";

export default function InventarioComponent() {
  const [inventarios, setInventarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [movimientoOpen, setMovimientoOpen] = useState(false);
  const [historialOpen, setHistorialOpen] = useState(false);

  const fetchInventarios = async () => {
    setLoading(true);
    try {
      const { data } = await getInventario();
      setInventarios(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventarios();
  }, []);

  const handleOpenModal = (inv = null) => {
    setSelected(inv);
    setModalOpen(true);
  };
  const handleCloseModal = () => setModalOpen(false);

  const handleOpenMovimiento = (inv) => {
    setSelected(inv);
    setMovimientoOpen(true);
  };
  const handleCloseMovimiento = () => setMovimientoOpen(false);

  const handleOpenHistorial = (inv) => {
    setSelected(inv);
    setHistorialOpen(true);
  };
  const handleCloseHistorial = () => setHistorialOpen(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sky-800">Inventario</h1>
        <button
            onClick={() => handleOpenModal()}
            className="bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 transition-all cursor-pointer"
          >
            <PlusIcon className="h-5 w-5"/>
        </button>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow p-4">
        <table className="w-full border text-sm">
          <thead className="bg-sky-100">
            <tr>
              <th className="p-2 text-left border">Nombre</th>
              <th className="p-2 text-left border">Categoría</th>
              <th className="p-2 text-left border">Unidad de medida</th>
              <th className="p-2 text-center border">Stock</th>
              <th className="p-2 text-center border">Costo Promedio</th>
              <th className="p-2 text-center border">Sucursal</th>
              <th className="p-2 text-center border">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="p-3 text-center text-gray-500">
                  Cargando inventario...
                </td>
              </tr>
            ) : inventarios.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-3 text-center text-gray-500">
                  No hay registros
                </td>
              </tr>
            ) : (
              inventarios.map((inv) => (
                <tr key={inv.id} className="border-b hover:bg-blue-50">
                  <td className="p-2 border">{inv.nombre}</td>
                  <td className="p-2 border">{CategoriasInventario[inv.categoria]}</td>
                  <td className="p-2 border">{UnidadMedida[inv.unidad]}</td>
                  <td className="p-2 border text-center">{inv.stockActual}</td>
                  <td className="p-2 border text-center">Q{inv.costoPromedio}</td>
                  <td className="p-2 border text-center">{inv.sucursal}</td>
                  <td className="p-2 border text-center space-x-2">
                    <button
                      onClick={() => handleOpenMovimiento(inv)}
                      className="bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600 cursor-pointer"
                    >
                      Movimiento
                    </button>
                    <button
                      onClick={() => handleOpenHistorial(inv)}
                      className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 cursor-pointer"
                    >
                      Ver Historial
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>


      {modalOpen && (
        <InventarioForm
          selected={selected}
          onSaved={() => {
            handleCloseModal();
            fetchInventarios();
          }}
          onCancel={handleCloseModal}
        />
      )}

      {movimientoOpen && selected && (
        <InventarioMovimientoForm
          inventario={selected}
          onClose={() => {
            handleCloseMovimiento();
            fetchInventarios();
          }}
        />
      )}

      {historialOpen && selected && (
        <InventarioMovimientoHistorial
          inventario={selected}
          onClose={handleCloseHistorial}
        />
      )}
    </div>
  );
}
