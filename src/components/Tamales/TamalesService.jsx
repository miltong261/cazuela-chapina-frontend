import api from '../../api'

const endpoint = '/Tamales'

export const getTamales = () => api.get(endpoint)
export const getTamal = (id) => api.get(`${endpoint}/${id}`)
export const createTamal = (data) => api.post(endpoint, data)
export const updateTamal = (id, data) => api.put(`${endpoint}/${id}`, data)
export const deleteTamal = (id) => api.delete(`${endpoint}/${id}`)
