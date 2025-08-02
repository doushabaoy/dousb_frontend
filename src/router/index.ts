import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => import('../pages/IndexPage.vue'),
    },
    {
      path: '/team',
      name: 'team',
      component: () => import('../pages/TeamPage.vue'),
    },
    {
      path: '/user',
      name: 'user',
      component: () => import('../pages/UserPage.vue'),
    },
    {
      path: '/user/edit',
      name: 'edit',
      component: () => import('../pages/UserEditPage.vue'),
    },
    {
      path: '/search',
      name: 'search',
      component: () => import('../pages/SearchPage.vue'),
    },
    {
      path: '/user/list',
      name: 'list',
      component: () => import('../pages/SearchResultPage.vue'),
    },
    {
      path: '/user/login',
      name: 'login',
      component: () => import('../pages/UserLoginPage.vue'),
    },
    {
      path: '/team/add',
      name: 'add',
      component: () => import('../pages/TeamAddPage.vue'),
    },
  ],
})

export default router
