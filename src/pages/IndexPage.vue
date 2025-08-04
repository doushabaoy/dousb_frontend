<template>
  <van-cell title="心动匹配" value="内容">
    <van-switch size="15px" v-model="checked" @change="onChange" />
  </van-cell>
  <user-card-list :userList="userList" />
  <van-empty v-if="!userList || userList.length < 1" description="数据为空" />
</template>

<script lang="ts" setup>
import type { UserType } from '@/models/user'
import { onMounted, ref } from 'vue'
import { matchUsersByTagsApi, recommendUserApi } from '../apis/user'
const checked = ref(false)
const userList = ref<UserType[]>([])
/**
 * 获取用户列表
 */
const userListData = async () => {
  const res = await recommendUserApi(10, 1)
  if (res) {
    res.data.data.records.forEach((user: any) => {
      if (user.tags) {
        user.tags = JSON.parse(user.tags)
      }
    })
    userList.value = res.data.data.records
  }
}
const onChange = async () => {
  if (checked.value) {
    matchUserData()
  } else {
    userListData()
  }
}
/**
 * 匹配用户
 */
const matchUserData = async () => {
  const res = await matchUsersByTagsApi()
  console.log(res)
  if (res) {
    res.data.data.forEach((user: any) => {
      if (user.tags) {
        user.tags = JSON.stringify(user.tags)
      }
    })
    userList.value = res.data.data
  }
}
onMounted(() => {
  userListData()
})
</script>

<style lang="scss"></style>
