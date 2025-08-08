<template>
  <van-nav-bar
    :title="route.meta.title"
    right-text="按钮"
    left-arrow
    @click-left="onClickLeft"
    @click-right="onClickRight"
  >
    <template #right>
      <van-icon name="search" szie="18" />
    </template>
  </van-nav-bar>

  <div class="content">
    <router-view />
  </div>
  <van-tabbar route>
    <van-tabbar-item icon="home-o" replace to="/">主页</van-tabbar-item>
    <van-tabbar-item icon="search" replace to="/team">队伍</van-tabbar-item>
    <van-tabbar-item icon="friends-o" replace to="/user">个人</van-tabbar-item>
  </van-tabbar>
</template>

<script lang="ts" setup>
import router from '@/router'
import { useRoute } from 'vue-router'
const route = useRoute()
const onClickLeft = () => history.back()
const onClickRight = () => {
  router.push('/search')
}
</script>

<style lang="scss" scoped>
.content {
  padding-bottom: 50px;
}
</style>
