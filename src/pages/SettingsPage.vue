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
import { getUserInfoApi } from '@/apis/user'
import type { UserType } from '@/models/user'
import router from '@/router'
import { useUserStore } from '@/stores/user'
import { showLoadingToast } from 'vant'
import { onMounted, ref } from 'vue'
const userStore = useUserStore()
const currentUser: UserType | null = userStore.getCurrentUser()
const user = ref<UserType>({})
//获取用户信息
const userInfo = async () => {
  const res = await getUserInfoApi()
  if (res.data.code === 0 && res.data.data) {
    user.value = res.data.data
  } else {
    showLoadingToast('请先登录')
    router.push('/user/login')
  }
}
onMounted(() => {
  userInfo()
})
</script>

<style lang="scss" scoped></style>
