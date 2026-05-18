<template>
  <div class="container">
    <div class="header">
      <h1>Alumnos</h1>
      <router-link to="/nuevo" class="btn-agregar">+ Nuevo alumno</router-link>
    </div>

    <p v-if="loading">Cargando...</p>
    <p v-if="error" class="error">{{ error }}</p>

    <table v-if="alumnos.length">
      <thead>
        <tr>
          <th>No. Control</th>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Teléfono</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="alumno in alumnos" :key="alumno.id">
          <td>{{ alumno.numero_control }}</td>
          <td>{{ alumno.nombre }}</td>
          <td>{{ alumno.correo }}</td>
          <td>{{ alumno.telefono }}</td>
          <td>
            <router-link :to="`/editar/${alumno.id}`" class="btn-editar">Editar</router-link>
            <button @click="eliminar(alumno.id)" class="btn-eliminar">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else-if="!loading">No hay alumnos registrados.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAlumnos, deleteAlumno } from '../services/alumnoService'

const alumnos = ref([])
const loading = ref(false)
const error   = ref(null)

const cargar = async () => {
  loading.value = true
  try {
    const res = await getAlumnos()
    alumnos.value = res.data
  } catch (e) {
    error.value = 'Error al cargar los alumnos'
  } finally {
    loading.value = false
  }
}

const eliminar = async (id) => {
  if (!confirm('¿Seguro que deseas eliminar este alumno?')) return
  try {
    await deleteAlumno(id)
    alumnos.value = alumnos.value.filter(a => a.id !== id)
  } catch (e) {
    error.value = 'Error al eliminar el alumno'
  }
}

onMounted(cargar)
</script>

<style scoped>
.container  { max-width: 900px; margin: 2rem auto; padding: 0 1rem; font-family: sans-serif; }
.header     { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
table       { width: 100%; border-collapse: collapse; }
th, td      { padding: 0.75rem 1rem; border: 1px solid #ddd; text-align: left; }
th          { background: #f4f4f4; }
.btn-agregar  { background: #3b82f6; color: white; padding: 0.5rem 1rem; border-radius: 6px; text-decoration: none; }
.btn-editar   { background: #f59e0b; color: white; padding: 0.3rem 0.7rem; border-radius: 4px; text-decoration: none; margin-right: 0.5rem; font-size: 0.85rem; }
.btn-eliminar { background: #ef4444; color: white; padding: 0.3rem 0.7rem; border-radius: 4px; border: none; cursor: pointer; font-size: 0.85rem; }
.error      { color: red; }
</style>