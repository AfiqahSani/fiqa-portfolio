import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import InvestigationView from '../views/InvestigationView.vue'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/games/the-case-files', component: InvestigationView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
