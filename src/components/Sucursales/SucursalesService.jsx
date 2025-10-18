import api from '../../api'

const endpoint = '/Sucursales'

export const getSucursales = () => api.get(endpoint)
export const getSucursal = (id) => api.get(`${endpoint}/${id}`)
export const createSucursal = (data) => api.post(endpoint, data)
export const updateSucursal = (id, data) => api.put(`${endpoint}/${id}`, data)
export const deleteSucursal = (id) => api.delete(`${endpoint}/${id}`)
