<template>
  <user-card-list :userList="userList" />
  <van-empty v-if="!userList || userList.length < 1" description="数据为空" />
</template>

<script lang="ts" setup>
import type { UserType } from '@/models/user'
import { onMounted, ref } from 'vue'
import { recommendUserApi } from '../apis/user'
const userList = ref<UserType[]>([])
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
onMounted(() => {
  userListData()
})
</script>

<style lang="scss"></style>
