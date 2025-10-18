export const obtenerPrecioTamal = (tamal, tipoVenta) => {
  const tipo = tipoVenta.replace(/\s+/g, "").toLowerCase();

  switch (tipo) {
    case "unidad":
      return tamal.precioUnidad
    case "mediadocena":
      return tamal.precioMediaDocena
    case "docena":
      return tamal.precioDocena
    default:
      return 0
  }
}

export const obtenerPrecioBebida = (bebida, tipoVenta) => {
  const tipo = tipoVenta.replace(/\s+/g, "").toLowerCase();

  switch (tipo) {
    case "vaso12oz":
      return bebida.precioVaso
    case "jarro1l":
      return bebida.precioJarro
    default:
      return 0
  }
}
