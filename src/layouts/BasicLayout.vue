<template>
  <van-nav-bar
    title="标题"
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
  <van-tabbar @change="onChange" route>
    <van-tabbar-item icon="home-o" replace to="/">主页</van-tabbar-item>
    <van-tabbar-item icon="search" replace to="/team">队伍</van-tabbar-item>
    <van-tabbar-item icon="friends-o" replace to="/user">个人</van-tabbar-item>
  </van-tabbar>
</template>

<script lang="ts" setup>
import router from '@/router'
import { showToast } from 'vant'
const onClickLeft = () => history.back()
const onClickRight = () => {
  router.push('/search')
}
const onChange = (index: string) => showToast(`标签 ${index}`)
</script>

<style lang="scss" scoped>
.content {
  padding-bottom: 50px;
}
</style>
