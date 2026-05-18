<template>
  <div class="container">
    <h1>{{ esEdicion ? 'Editar alumno' : 'Nuevo alumno' }}</h1>

    <form @submit.prevent="guardar">
      <div class="campo">
        <label>Nombre</label>
        <input v-model="form.nombre" required />
      </div>
      <div class="campo">
        <label>Número de control</label>
        <input v-model="form.numero_control" required />
      </div>
      <div class="campo">
        <label>Fecha de nacimiento</label>
        <input v-model="form.fecha_nacimiento" type="date" required />
      </div>
      <div class="campo">
        <label>Género</label>
        <select v-model="form.genero" required>
          <option value="">Selecciona...</option>
          <option value="1">Masculino</option>
          <option value="2">Femenino</option>
          <option value="3">Otro</option>
        </select>
      </div>
      <div class="campo">
        <label>Correo</label>
        <input v-model="form.correo" type="email" required />
      </div>
      <div class="campo">
        <label>Teléfono</label>
        <input v-model="form.telefono" />
      </div>

      <p v-if="error" class="error">{{ error }}</p>

      <div class="acciones">
        <router-link to="/" class="btn-cancelar">Cancelar</router-link>
        <button type="submit" class="btn-guardar">
          {{ esEdicion ? 'Actualizar' : 'Guardar' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getAlumno, createAlumno, updateAlumno } from '../services/alumnoService'

const route  = useRoute()
const router = useRouter()

const esEdicion = computed(() => !!route.params.id)
const error     = ref(null)

const form = ref({
  nombre: '', numero_control: '', fecha_nacimiento: '',
  genero: '', correo: '', telefono: ''
})

onMounted(async () => {
  if (esEdicion.value) {
    try {
      const res = await getAlumno(route.params.id)
      const a = res.data
      form.value = {
        nombre:           a.nombre,
        numero_control:   a.numero_control,
        fecha_nacimiento: a.fecha_nacimiento?.split('T')[0],
        genero:           String(a.genero),
        correo:           a.correo,
        telefono:         a.telefono
      }
    } catch (e) {
      error.value = 'Error al cargar el alumno'
    }
  }
})

const guardar = async () => {
  try {
    if (esEdicion.value) {
      await updateAlumno(route.params.id, form.value)
    } else {
      await createAlumno(form.value)
    }
    router.push('/')
  } catch (e) {
    error.value = 'Error al guardar. Verifica los datos.'
  }
}
</script>

<style scoped>
.container  { max-width: 500px; margin: 2rem auto; padding: 0 1rem; font-family: sans-serif; }
.campo      { display: flex; flex-direction: column; margin-bottom: 1rem; }
label       { font-weight: bold; margin-bottom: 0.3rem; font-size: 0.9rem; }
input, select { padding: 0.5rem; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem; }
.acciones   { display: flex; gap: 1rem; margin-top: 1.5rem; }
.btn-guardar  { background: #3b82f6; color: white; padding: 0.6rem 1.5rem; border: none; border-radius: 6px; cursor: pointer; font-size: 1rem; }
.btn-cancelar { background: #6b7280; color: white; padding: 0.6rem 1.5rem; border-radius: 6px; text-decoration: none; font-size: 1rem; }
.error      { color: red; }
</style>