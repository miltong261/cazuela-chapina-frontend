import api from '../../api'

const endpoint = '/Combos'

export const getCombos = () => api.get(endpoint)
export const getCombo = (id) => api.get(`${endpoint}/${id}`)
export const createCombo = (data) => api.post(endpoint, data)
export const updateCombo = (id, data) => api.put(`${endpoint}/${id}`, data)
export const deleteCombo = (id) => api.delete(`${endpoint}/${id}`)
