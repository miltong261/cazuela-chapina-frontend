import api from '../../api';

const endpoint = '/Reportes'

export const getVentasResumen = ({ fechaInicio, fechaFin, modo = 'mensual', sucursalId = '' }) => {
  return api.get(`${endpoint}/ventas-resumen`, {
    params: { fechaInicio, fechaFin, modo, sucursalId }
  });
};

export const getTamalesMasVendidos = ({ fechaInicio, fechaFin, sucursalId = '' }) => { 
  return api.get(`${endpoint}/tamales-mas-vendidos`, {
    params: { fechaInicio, fechaFin, sucursalId }
  });
}

export const getBebidasPreferidasPorHorario = ({ fechaInicio, fechaFin, sucursalId = '' }) => {
  return api.get(`${endpoint}/bebidas-preferidas-horario`, {
    params: { fechaInicio, fechaFin, sucursalId }
  });
};

export const getProporcionPicante = ({ fechaInicio, fechaFin, sucursalId = '' }) => {
  return api.get(`${endpoint}/proporcion-picante`, {
    params: { fechaInicio, fechaFin, sucursalId }
  });
}

export const getUtilidades = ({ fechaInicio, fechaFin, sucursalId = '' }) => {
  return api.get(`${endpoint}/utilidades-por-linea`, {
    params: { fechaInicio, fechaFin, sucursalId }
  });
};

export const getDesperdicioMateriaPrima = ({ fechaInicio, fechaFin, sucursalId = '' }) => {
  return api.get(`${endpoint}/desperdicio`, {
    params: { fechaInicio, fechaFin, sucursalId }
  });
};

export const getResumenLlm = ({ tipo = 'ventas', fechaInicio, fechaFin, textoExtra, modo, sucursalId = '' }) => {
  return api.get(`${endpoint}/resumen-reportes-llm`, {
    params: { tipo, fechaInicio, fechaFin, textoExtra, modo, sucursalId }
  });
};


