import { useEffect, useState } from "react";
import { TipoMovimiento } from "../../helpers/enums";
import { getMovimientosInventario } from "./InventarioService";

export default function InventarioMovimientoHistorial({ inventario, onClose }) {
  const [movimientos, setMovimientos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMovimientos = async () => {
    setLoading(true);
    try {
      console.log('hola', inventario.id)
      const { data } = await getMovimientosInventario(inventario.id);
      setMovimientos(data || []);
    } catch (err) {
      console.error(err);
      setMovimientos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovimientos();
  }, [inventario]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl p-6 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 cursor-pointer"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-sky-700 mb-4">
          Historial de Movimientos: {inventario.nombre}
        </h2>

        {loading ? (
          <div className="text-center text-gray-500">Cargando historial...</div>
        ) : movimientos.length === 0 ? (
          <div className="text-center text-gray-500">No hay movimientos registrados.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border">
              <thead className="bg-sky-100">
                <tr>
                  <th className="p-2 border">#</th>
                  <th className="p-2 border">Tipo</th>
                  <th className="p-2 border">Cantidad</th>
                  <th className="p-2 border">Observación</th>
                  <th className="p-2 border">Usuario</th>
                  <th className="p-2 border">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {movimientos.map((m, index) => (
                  <tr key={m.id} className="border-t hover:bg-blue-50">
                    <td className="p-2 border text-center">{index + 1}</td>
                    <td className="p-2 border">{TipoMovimiento[m.tipo]}</td>
                    <td className="p-2 border text-center">{m.cantidad}</td>
                    <td className="p-2 border">{m.observacion || "—"}</td>
                    <td className="p-2 border">{m.usuario}</td>
                    <td className="p-2 border">{new Date(m.fecha).toLocaleString("es-GT")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
