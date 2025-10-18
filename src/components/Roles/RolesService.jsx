import api from '../../api'

const endpoint = '/Roles'

export const getRoles = () => api.get(endpoint)
