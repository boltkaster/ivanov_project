import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue')
    },
    {
      path: '/equipment',
      name: 'equipment',
      component: () => import('../views/Equipment.vue')
    },
    {
      path: '/fish',
      name: 'fish',
      component: () => import('../views/Fish.vue')
    }
  ]
})

export default router
