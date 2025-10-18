import api from '../../api';

const endpoint = '/inventario'

export const getInventario = () => api.get(endpoint);
export const createInventario = (data) => api.post(endpoint, data);
export const createMovimiento = (data) => api.post(`${endpoint}/movimiento`, data);
export const getMovimientosInventario = (id) => api.get(`${endpoint}/movimientos/${id}`);