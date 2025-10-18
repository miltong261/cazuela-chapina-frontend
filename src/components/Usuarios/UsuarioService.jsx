import api from '../../api'

const endpoint = '/Usuarios'

export const getUsuarios = () => api.get(endpoint)
export const createUsuario = (data) => api.post(endpoint, data)
export const deleteUsuario = (id) => api.delete(`${endpoint}/${id}`)
