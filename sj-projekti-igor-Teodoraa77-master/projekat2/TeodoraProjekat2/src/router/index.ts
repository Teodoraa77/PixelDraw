import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    
      {
        path: '/logout',
        name: 'logout',
        component: () => import('../views/Logout.vue')
      }
      
    ,
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue')
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/Registar.vue')
    },
    {
      path: '/gallery',
      name: 'gallery',
      component: () => import('../views/Galerija.vue')
    },
    {
      path: '/draw',
      name: 'draw',
      component: () => import('../views/Crtanje.vue')
    }
    
  ]
});

export default router;



