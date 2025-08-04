<template>
  <van-cell
    title="昵称"
    is-link
    to="/user/edit"
    :value="user?.userName"
    @click="toEdit('userName', '昵称', user.userName, user.id)"
  />
  <van-cell title="账号" :value="user?.userAccount" />
  <van-cell title="头像" is-link to="/user/edit">
    <img style="height: 48px" :src="user?.avatarUrl" alt="头像" />
  </van-cell>
  <van-cell
    title="性别"
    is-link
    to="/user/edit"
    :value="user?.gender === 1 ? '男' : '女'"
    @click="toEdit('gender', '性别', user.gender, user.id)"
  />
  <van-cell
    title="电话"
    is-link
    to="/user/edit"
    :value="user?.phone"
    @click="toEdit('phone', '电话', user.phone, user.id)"
  />
  <van-cell
    title="邮箱"
    is-link
    to="/user/edit"
    :value="user?.email"
    @click="toEdit('email', '邮箱', user.email, user.id)"
  />
  <van-cell
    title="注册时间"
    :value="user?.createTime ? formatTime(new Date(user.createTime)) : '未设置'"
  />
  <van-button
    block
    szie="large"
    color="#999999"
    type="danger"
    @click="dologot()"
    style="margin-top: 16px"
    >退出登录</van-button
  >
</template>

<script lang="ts" setup>
import { getUserInfoApi, logoutApi } from '@/apis/user'
import type { UserType } from '@/models/user'
import dayjs from 'dayjs'
import { showFailToast, showLoadingToast, showSuccessToast } from 'vant'
import { onMounted, ref } from 'vue'
import router from '../../router'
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
//退出登录
const dologot = async () => {
  const res = await logoutApi()
  if (res.data.code === 0) {
    showSuccessToast('已退出,请重新登录')
    router.push('/user/login')
  } else {
    showFailToast(res.data.message)
  }
}
//数据请求
const toEdit = (editKey: string, editName: string, currentValue: string, userId: number) => {
  router.push({
    path: '/user/edit',
    query: {
      editKey,
      editName,
      currentValue,
      userId,
    },
  })
}
/**
 * 格式化时间
 */
const formatTime = (time: Date) => {
  return dayjs(time).format('YYYY-MM-DD HH:mm:ss')
}
onMounted(() => {
  userInfo()
})
</script>

<style lang="scss" scoped></style>
