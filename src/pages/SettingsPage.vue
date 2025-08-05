<template>
  <div id="settings-page">
    <van-row justify="center">
      <van-image round width="7rem" height="7rem" :src="currentUser?.avatarUrl" />
    </van-row>
    <van-cell title="用户名" :value="currentUser?.userName" />
    <van-cell title="个人信息" is-link to="/user/info" />
    <van-cell title="我创建的队伍" is-link to="/user/team/create" />
    <van-cell title="我加入的队伍" is-link to="/user/team/join" />
  </div>
</template>

<script lang="ts" setup>
import type { UserType } from '@/models/user'
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()
const currentUser: UserType | null = userStore.getCurrentUser()
</script>

<style lang="scss" scoped></style>
