import { useEffect, useState } from "react";
import {
  PresentacionBebida,
  PresentacionTamal,
  TipoPago,
  TipoVenta,
} from "../../helpers/enums";
import { getVenta } from "./VentasService";

export default function VentaDetalle({ ventaId, onClose }) {
  const [venta, setVenta] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getVenta(ventaId);
        setVenta(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (ventaId) load();
  }, [ventaId]);

  if (loading)
    return (
      <p className="text-center text-blue-600 animate-pulse">
        Cargando detalle...
      </p>
    );
  if (!venta)
    return (
      <p className="text-center text-gray-500 italic">
        No se encontró la venta.
      </p>
    );

  return (
    <div className="space-y-6 p-4">
      <h2 className="text-3xl font-bold text-blue-700 border-b pb-2">
        Detalle de Venta #{venta.id}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          ["Atendió", venta.usuario],
          ["Sucursal", venta.sucursal],
          ["Cliente", venta.clienteNombre],
          ["Teléfono", venta.clienteTelefono || "N/A"],
          ["Dirección", venta.clienteDireccion || "N/A"],
          ["Fecha", new Date(venta.fecha).toLocaleString("es-GT")],
          ["Tipo", TipoVenta[venta.tipo]],
          ["Pago", TipoPago[venta.pago]],
        ].map(([label, value], i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow p-3 flex justify-between items-center"
          >
            <span className="font-semibold text-gray-700">{label}:</span>
            <span className="text-gray-900">{value}</span>
          </div>
        ))}
      </div>

      {venta.tamales?.length > 0 && (
        <div className="bg-blue-50 p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-blue-700 mb-3">Tamales</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-blue-200">
                <tr>
                  <th className="p-2 text-left">#</th>
                  <th className="p-2 text-left">Nombre</th>
                  <th className="p-2 text-left">Presentación</th>
                  <th className="p-2 text-right">Cantidad</th>
                  <th className="p-2 text-right">Precio</th>
                  <th className="p-2 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {venta.tamales.map((t, i) => (
                  <tr key={i} className="border-b hover:bg-blue-100">
                    <td className="p-2">{i + 1}</td>
                    <td className="p-2">{t.nombre}</td>
                    <td className="p-2">{PresentacionTamal[t.presentacion]}</td>
                    <td className="p-2 text-right">{t.cantidad}</td>
                    <td className="p-2 text-right">Q{t.precio.toFixed(2)}</td>
                    <td className="p-2 text-right">
                      Q{(t.cantidad * t.precio).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {venta.bebidas?.length > 0 && (
        <div className="bg-green-50 p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-green-700 mb-3">Bebidas</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-green-200">
                <tr>
                  <th className="p-2 text-left">#</th>
                  <th className="p-2 text-left">Nombre</th>
                  <th className="p-2 text-left">Presentación</th>
                  <th className="p-2 text-right">Cantidad</th>
                  <th className="p-2 text-right">Precio</th>
                  <th className="p-2 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {venta.bebidas.map((b, i) => (
                  <tr key={i} className="border-b hover:bg-green-100">
                    <td className="p-2">{i + 1}</td>
                    <td className="p-2">{b.nombre}</td>
                    <td className="p-2">{PresentacionBebida[b.presentacion]}</td>
                    <td className="p-2 text-right">{b.cantidad}</td>
                    <td className="p-2 text-right">Q{b.precio.toFixed(2)}</td>
                    <td className="p-2 text-right">
                      Q{(b.cantidad * b.precio).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {venta.combos?.length > 0 && (
        <div className="bg-purple-50 p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-purple-700 mb-3">Combos</h3>
          {venta.combos.map((c, i) => (
            <div key={i} className="mb-4 border rounded-lg p-3 bg-purple-100">
              <p className="font-semibold text-purple-800 mb-2">
                #{ i + 1}: {c.nombre} - Cantidad: {c.cantidad} - Precio: Q
                {c.precio.toFixed(2)}
              </p>
              {c.detalles?.tamales?.length > 0 && (
                <ul className="list-disc list-inside text-sm mb-1">
                  {c.detalles.tamales.map((t, j) => (
                    <li key={j}>
                      {t.nombre} ({PresentacionTamal[t.presentacion]}) - Cantidad: {t.cantidad}
                    </li>
                  ))}
                </ul>
              )}
              {c.detalles?.bebidas?.length > 0 && (
                <ul className="list-disc list-inside text-sm">
                  {c.detalles.bebidas.map((b, j) => (
                    <li key={j}>
                      {b.nombre} ({PresentacionBebida[b.presentacion]}) - Cantidad: {b.cantidad}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      <p className="text-right font-bold text-2xl text-blue-700 mt-2">
        Total: Q{venta.total.toFixed(2)}
      </p>

      <div className="text-right">
        <button
          onClick={onClose}
          className="mt-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold px-5 py-2 rounded-lg shadow cursor-pointer"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
