import api from '../../api';

const endpoint = '/Ventas'

export const getVentas = ({ fechaInicio, fechaFin, sucursalId = '' }) => {
  return api.get(endpoint, {
    params: { fechaInicio, fechaFin, sucursalId }
  });
};

export const getVenta = (id) => api.get(`${endpoint}/${id}`)
export const createVenta = (data) => api.post(endpoint, data)
