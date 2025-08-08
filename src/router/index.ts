import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      meta: {
        title: '伙伴匹配',
      },
      component: () => import('../pages/IndexPage.vue'),
    },
    {
      path: '/team',
      name: 'team',
      meta: {
        title: '发现队伍',
      },
      component: () => import('../pages/team/TeamPage.vue'),
    },
    {
      path: '/user',
      name: 'user',
      meta: {
        title: '个人中心',
      },
      component: () => import('../pages/SettingsPage.vue'),
    },
    {
      path: '/user/info',
      name: 'info',
      meta: {
        title: '用户信息',
      },
      component: () => import('../pages/user/UserInfoPage.vue'),
    },
    {
      path: '/user/team/create',
      name: 'create',
      meta: {
        title: '创建队伍',
      },
      component: () => import('../pages/user/UserCreateTeamPage.vue'),
    },
    {
      path: '/user/team/join',
      name: 'join',
      meta: {
        title: '加入队伍',
      },
      component: () => import('../pages/user/UserJoinTeamPage.vue'),
    },
    {
      path: '/user/edit',
      name: 'edit',
      meta: {
        title: '编辑信息',
      },
      component: () => import('../pages/user/UserEditPage.vue'),
    },
    {
      path: '/search',
      name: 'search',
      meta: {
        title: '搜索队伍',
      },
      component: () => import('../pages/search/SearchPage.vue'),
    },
    {
      path: '/user/list',
      name: 'list',
      meta: {
        title: '用户列表',
      },
      component: () => import('../pages/search/SearchResultPage.vue'),
    },
    {
      path: '/user/login',
      name: 'login',
      meta: {
        title: '登录',
      },
      component: () => import('../pages/user/UserLoginPage.vue'),
    },
    {
      path: '/team/add',
      name: 'add',
      meta: {
        title: '创建队伍',
      },
      component: () => import('../pages/team/TeamAddPage.vue'),
    },
    {
      path: '/team/update',
      name: 'update',
      meta: {
        title: '编辑队伍',
      },
      component: () => import('../pages/team/TeamEditPage.vue'),
    },
  ],
})

export default router
