import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api'
})

export const getAlumnos = () => api.get('/alumnos')
export const getAlumno = (id) => api.get(`/alumnos/${id}`)
export const createAlumno = (data) => api.post('/alumnos', data)
export const updateAlumno = (id, data) => api.put(`/alumnos/${id}`, data)
export const deleteAlumno = (id) => api.delete(`/alumnos/${id}`)