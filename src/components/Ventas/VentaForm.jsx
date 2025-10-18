import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { useAuth } from "../../context/AuthContext"
import { PresentacionBebida, PresentacionTamal, TipoPago, TipoVenta } from "../../helpers/enums"
import { obtenerPrecioBebida, obtenerPrecioTamal } from "../../helpers/precios"
import { getBebidas } from "../Bebidas/BebidasService"
import { getCombos } from "../Combos/CombosService"
import { getTamales } from "../Tamales/TamalesService"
import { createVenta } from "./VentasService"

export default function VentaForm({ selected, onSaved, onCancel }) {
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  const [tamales, setTamales] = useState([])
  const [bebidas, setBebidas] = useState([])
  const [combos, setCombos] = useState([])

  const [form, setForm] = useState({
    cliente: "",
    telefono: "",
    direccion: "",
    tipoVenta: 0,
    mesa: "",
    tipoPago: 0,
    tipoProducto: "tamal",
    presentacion: "",
    cantidad: 1,
    items: [],
  })

  const [selectedProducto, setSelectedProducto] = useState(null)

  useEffect(() => {
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    const [resTamales, resBebidas, resCombos] = await Promise.all([
      getTamales(),
      getBebidas(),
      getCombos(),
    ])
    setTamales(resTamales.data)
    setBebidas(resBebidas.data)
    setCombos(resCombos.data)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleAgregarItem = () => {
    if (!selectedProducto) {
      toast.error("selecciona un producto")
      return
    } 

    if (!form.presentacion && (form.tipoProducto == "tamal" || form.tipoProducto == "bebida")) {
      toast.error("Selecciona una presentación")
      return
    }

    let precio = 0
    let nombre = selectedProducto.nombre
    let tipo = form.tipoProducto
    let presentacion = form.presentacion

    if (form.tipoProducto === "tamal") {
      precio = obtenerPrecioTamal(selectedProducto, form.presentacion)
    } else if (form.tipoProducto === "bebida") {
      precio = obtenerPrecioBebida(selectedProducto, form.presentacion)
    } else if (form.tipoProducto === "combo") {
      precio = selectedProducto.precio
      presentacion = "Combo"
    }

    const subtotal = precio * form.cantidad

    const nuevoItem = {
      tipo,
      nombre,
      presentacion,
      cantidad: form.cantidad,
      precio,
      subtotal,
    }

    setForm({
      ...form,
      items: [...form.items, nuevoItem],
      cantidad: 1,
      presentacion: "",
    })
    setSelectedProducto(null)
  }

  const handleEliminarItem = (index) => {
    const nuevosItems = form.items.filter((_, i) => i !== index)
    setForm({ ...form, items: nuevosItems })
  }

  const handleActualizarCantidad = (index, nuevaCantidad) => {
    const nuevosItems = form.items.map((item, i) => {
      if (i === index) {
        const cantidad = nuevaCantidad === "" ? "" : Math.max(Number(nuevaCantidad), 1)
        return {
          ...item,
          cantidad,
          subtotal: cantidad === "" ? 0 : cantidad * item.precio,
        }
      }
      return item
    })
    setForm({ ...form, items: nuevosItems })
  }

  const total = form.items.reduce((acc, item) => acc + item.subtotal, 0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.cliente.trim()) return alert("Ingresa el nombre del cliente")

    const tamalesData = form.items
      .filter((i) => i.tipo === "tamal")
      .map((i) => ({
        tamalId: tamales.find((t) => t.nombre === i.nombre)?.id,
        presentacion: Number(
          Object.keys(PresentacionTamal).find((k) => PresentacionTamal[k] === i.presentacion) ??
          PresentacionTamal.Unidad
        ),
        cantidad: i.cantidad,
        precio: i.precio,
      }))

    const bebidasData = form.items
      .filter((i) => i.tipo === "bebida")
      .map((i) => ({
        bebidaId: bebidas.find((b) => b.nombre === i.nombre)?.id,
        presentacion: Number(
          Object.keys(PresentacionBebida).find((k) => PresentacionBebida[k] === i.presentacion) ??
          PresentacionBebida.Vaso
        ),
        cantidad: i.cantidad,
        precio: i.precio,
      }))

    const combosData = form.items
      .filter((i) => i.tipo === "combo")
      .map((i) => ({
        comboId: combos.find((c) => c.nombre === i.nombre)?.id,
        cantidad: i.cantidad,
        precio: i.precio,
      }))

    const data = {
      clienteNombre: form.cliente,
      clienteTelefono: form.telefono,
      clienteDireccion: form.direccion,
      usuarioId: parseInt(user?.id),               
      sucursalId: parseInt(user?.sucursalId),   
      mesa: TipoVenta[parseInt(form.tipoVenta)] == 'Mesa' ? form.mesa : "",
      tipo: parseInt(form.tipoVenta),
      pago: parseInt(form.tipoPago),
      tamales: tamalesData,
      bebidas: bebidasData,
      combos: combosData,
    }

    setLoading(true)

    try {
      await createVenta(data)
      toast.success(`Venta registrada correctamente`)
      onSaved()
    } catch (err) {
      toast.error(`Error registrando venta`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-sky-700 mb-4">Nueva Venta</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-gray-700">Cliente</label>
          <input
            type="text"
            name="cliente"
            value={form.cliente}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700">Teléfono</label>
          <input
            type="text"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>
        <div>
          <label className="block text-gray-700">Dirección</label>
          <input
            type="text"
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {["tamal", "bebida", "combo"].map((tipo) => (
          <button
            key={tipo}
            type="button"
            onClick={() => setForm({ ...form, tipoProducto: tipo })}
            className={`p-2 rounded-lg font-semibold transition-all cursor-pointer ${
              form.tipoProducto === tipo
                ? "bg-sky-700 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
          </button>
        ))}
      </div>

      <div>
        <select
          className="border border-gray-300 rounded-md w-full p-2"
          value={selectedProducto?.id || ""}
          onChange={(e) => {
            const id = parseInt(e.target.value)
            const lista =
              form.tipoProducto === "tamal"
                ? tamales
                : form.tipoProducto === "bebida"
                ? bebidas
                : combos
            setSelectedProducto(lista.find((p) => p.id === id))
          }}
        >
          <option value="">Seleccionar producto...</option>
          {(form.tipoProducto === "tamal"
            ? tamales
            : form.tipoProducto === "bebida"
            ? bebidas
            : combos
          ).map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
      </div>

      {form.tipoProducto !== "combo" && (
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-600">
            Presentación
          </label>
          <select
            name="presentacion"
            value={form.presentacion}
            onChange={handleChange}
            className="border border-gray-300 rounded-md w-full p-2"
          >
            <option value="">Seleccionar...</option>
            {form.tipoProducto === "tamal"
              ? Object.values(PresentacionTamal).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))
              : Object.values(PresentacionBebida).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
          </select>
        </div>
      )}

      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-gray-600">Cantidad</label>
        <input
          type="number"
          min="1"
          name="cantidad"
          value={form.cantidad}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2 w-24"
        />
        <button
          type="button"
          onClick={handleAgregarItem}
          className="bg-sky-700 hover:bg-sky-800 text-white px-4 py-2 rounded-lg transition-all cursor-pointer"
        >
          Agregar
        </button>
      </div>

      {form.items.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full border text-sm">
            <thead className="bg-sky-100">
              <tr>
                <th className="border px-2 py-1">Tipo</th>
                <th className="border px-2 py-1">Producto</th>
                <th className="border px-2 py-1">Presentación</th>
                <th className="border px-2 py-1">Cantidad</th>
                <th className="border px-2 py-1">Precio</th>
                <th className="border px-2 py-1">Subtotal</th>
                <th className="border px-2 py-1">Acción</th>
              </tr>
            </thead>
            <tbody>
              {form.items.map((item, i) => (
                <tr key={i}>
                  <td className="border px-2 py-1">{item.tipo}</td>
                  <td className="border px-2 py-1">{item.nombre}</td>
                  <td className="border px-2 py-1">{item.presentacion}</td>
                  <td className="border px-2 py-1">
                    <input
                      type="number"
                      min="1"
                      value={item.cantidad}
                      onChange={(e) => {
                        const val = e.target.value
                        if (val === "") {
                          handleActualizarCantidad(i, "")
                        } else {
                          handleActualizarCantidad(i, Number(val))
                        }
                      }}
                      className="w-16 border rounded p-1 text-center"
                    />
                  </td>

                  <td className="border px-2 py-1">Q{item.precio}</td>
                  <td className="border px-2 py-1 font-semibold">Q{item.subtotal}</td>
                  <td className="border px-2 py-1">
                    <button
                      type="button"
                      onClick={() => handleEliminarItem(i)}
                      className="text-red-600 hover:text-red-800 font-semibold cursor-pointer"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-right text-lg font-semibold text-sky-700">
        Total: Q{total.toFixed(2)}
      </p>

      <div>
        <label className="block text-sm font-medium mb-1 text-gray-600">Tipo de Venta</label>
        <select
          name="tipoVenta"
          value={form.tipoVenta}
          onChange={handleChange}
          className="border border-gray-300 rounded-md w-full p-2"
        >
          {Object.entries(TipoVenta).map(([key, value]) => (
            <option key={key} value={key}>
              {value}
            </option>
          ))}
        </select>
      </div>

      {TipoVenta[parseInt(form.tipoVenta)] === 'Mesa' && (
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-600">Número de Mesa</label>
          <input
            type="text"
            name="mesa"
            value={form.mesa}
            onChange={handleChange}
            className="border border-gray-300 rounded-md w-full p-2"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-1 text-gray-600">Tipo de Pago</label>
        <select
          name="tipoPago"
          value={form.tipoPago}
          onChange={handleChange}
          className="border border-gray-300 rounded-md w-full p-2"
        >
          {Object.entries(TipoPago).map(([key, value]) => (
            <option key={key} value={key}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer"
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
  )
}
