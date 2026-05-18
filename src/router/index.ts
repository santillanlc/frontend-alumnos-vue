import { createRouter, createWebHistory } from 'vue-router'
import AlumnosView from '../views/AlumnosView.vue'
import AlumnoForm from '../views/AlumnoForm.vue'

const routes = [
  { path: '/',           component: AlumnosView },
  { path: '/nuevo',      component: AlumnoForm },
  { path: '/editar/:id', component: AlumnoForm },
]

export default createRouter({
  history: createWebHistory(),
  routes
})