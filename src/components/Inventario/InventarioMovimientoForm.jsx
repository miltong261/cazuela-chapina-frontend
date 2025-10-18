import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { TipoMovimiento } from "../../helpers/enums";
import { createMovimiento } from "./InventarioService";

export default function InventarioMovimientoForm({ inventario, onClose }) {
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  const [form, setForm] = useState({
    inventarioId: inventario.id,
    tipo: 0,
    cantidad: 0,
    observacion: "",
    usuarioId: parseInt(user?.id),
  });

  const handleSubmit = async e => {
    e.preventDefault();

    setLoading(true);

    try {
      await createMovimiento(form);
      toast.success("Movimiento registrado correctamente");
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Error al registrar el movimiento");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-40">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h3 className="text-xl font-semibold mb-4 text-sky-700">
          Movimiento - {inventario.nombre}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Tipo</label>
            <select
              value={form.tipo}
              onChange={e => setForm({ ...form, tipo: Number(e.target.value) })}
              className="border w-full rounded p-2"
            >
              {Object.entries(TipoMovimiento).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Cantidad</label>
            <input
              type="number"
              step="0.01"
              value={form.cantidad}
              onChange={e => setForm({ ...form, cantidad: parseFloat(e.target.value) })}
              className="border w-full rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Observación</label>
            <textarea
              value={form.observacion}
              onChange={e => setForm({ ...form, observacion: e.target.value })}
              className="border w-full rounded p-2"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 cursor-pointer"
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
              Registrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
