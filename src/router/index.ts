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
      component: () => import('../pages/team/TeamPage.vue'),
    },
    {
      path: '/user',
      name: 'user',
      component: () => import('../pages/SettingsPage.vue'),
    },
    {
      path: '/user/info',
      name: 'info',
      component: () => import('../pages/user/UserInfoPage.vue'),
    },
    {
      path: '/user/team/create',
      name: 'create',
      component: () => import('../pages/user/UserCreateTeamPage.vue'),
    },
    {
      path: '/user/team/join',
      name: 'join',
      component: () => import('../pages/user/UserJoinTeamPage.vue'),
    },
    {
      path: '/user/edit',
      name: 'edit',
      component: () => import('../pages/user/UserEditPage.vue'),
    },
    {
      path: '/search',
      name: 'search',
      component: () => import('../pages/search/SearchPage.vue'),
    },
    {
      path: '/user/list',
      name: 'list',
      component: () => import('../pages/search/SearchResultPage.vue'),
    },
    {
      path: '/user/login',
      name: 'login',
      component: () => import('../pages/user/UserLoginPage.vue'),
    },
    {
      path: '/team/add',
      name: 'add',
      component: () => import('../pages/team/TeamAddPage.vue'),
    },
    {
      path: '/team/update',
      name: 'update',
      component: () => import('../pages/team/TeamEditPage.vue'),
    },
  ],
})

export default router
