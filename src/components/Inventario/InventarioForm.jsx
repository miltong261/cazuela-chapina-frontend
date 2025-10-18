import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { CategoriasInventario, UnidadesPorCategoria } from "../../helpers/enums";
import { getSucursales } from "../Sucursales/SucursalesService";
import { createInventario } from "./InventarioService";

export default function InventarioForm({ selected, onSaved, onCancel }) {
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    nombre: "",
    categoria: 0,
    unidad: 0,
    stockActual: 0,
    costoPromedio: 0,
    sucursalId: 0,
  });
  const [sucursales, setSucursales] = useState([]);

  useEffect(() => {
    const fetchSucursales = async () => {
      try {
        const { data } = await getSucursales();
        setSucursales(data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSucursales();
  }, []);

  const unidades = UnidadesPorCategoria[form.categoria] || [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: parseInt(value) });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    setLoading(true);

    try {
      await createInventario(form);
      toast.success("Inventario registrado correctamente");
      onSaved();
    } catch (err) {
      console.error(err);
      toast.error("Error al registrar el inventario");
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-40">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h3 className="text-xl font-semibold mb-4 text-sky-700">
          Nuevo Inventario
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Nombre</label>
            <input
              type="text"
              value={form.nombre}
              onChange={e => setForm({ ...form, nombre: e.target.value })}
              className="border w-full rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Categoría</label>
            <select
              value={form.categoria}
              onChange={e => setForm({ ...form, categoria: Number(e.target.value) })}
              className="border w-full rounded p-2"
            >
              {Object.entries(CategoriasInventario).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-medium">Unidad de Medida</label>
            <select
              name="unidad"
              value={form.unidad}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            >
              <option value="">Seleccione unidad...</option>
              {unidades.map(u => (
                <option key={u.value} value={u.value}>{u.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Stock Inicial</label>
            <input
              type="number"
              step="0.01"
              value={form.stockActual}
              onChange={e => setForm({ ...form, stockActual: parseFloat(e.target.value) })}
              className="border w-full rounded p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Costo Promedio</label>
            <input
              type="number"
              step="0.01"
              value={form.costoPromedio}
              onChange={e => setForm({ ...form, costoPromedio: parseFloat(e.target.value) })}
              className="border w-full rounded p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Sucursal</label>
            <select
              value={form.sucursalId}
              onChange={e => setForm({ ...form, sucursalId: Number(e.target.value) })}
              className="border w-full rounded p-2"
              required
            >
              <option value="">Seleccione una sucursal</option>
              {sucursales.map(s => (
                <option key={s.id} value={s.id}>
                  {s.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onCancel}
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
