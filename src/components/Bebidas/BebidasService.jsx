import api from '../../api'

const endpoint = '/Bebidas'

export const getBebidas = () => api.get(endpoint)
export const getBebida = (id) => api.get(`${endpoint}/${id}`)
export const createBebida = (data) => api.post(endpoint, data)
export const updateBebida = (id, data) => api.put(`${endpoint}/${id}`, data)
export const deleteBebida = (id) => api.delete(`${endpoint}/${id}`)
