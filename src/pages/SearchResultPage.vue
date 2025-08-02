<template>
  <van-card
    v-for="user in userList"
    :key="user.id"
    :title="`${user.userName}`"
    :desc="`${user.profile}`"
    :thumb="user.avatarUrl"
  >
    <template #tags>
      <van-tag
        plain
        text-color="#3B82F6"
        v-for="tag in user.tags"
        :key="tag"
        style="margin-right: 8px; margin-top: 8px"
        >{{ tag }}</van-tag
      >
    </template>
    <template #footer>
      <van-button size="mini" color="#A855F7">联系我</van-button>
    </template>
  </van-card>
  <van-empty v-if="!userList || userList.length < 1" description="搜索结果为空" />
</template>

<script lang="ts" setup>
import type { UserType } from '@/models/user'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { searchUsersByTagsApi } from '../apis/user' // 引入抽离的 API 函数，路径根据实际情况调整
const route = useRoute()
const userList = ref<UserType[]>([])
const tags = route.query.tag as string[]
const userListData = async () => {
  const res = await searchUsersByTagsApi(tags as string[])
  if (res) {
    res.data.data.forEach((user: any) => {
      user.tags = JSON.parse(user.tags)
    })
    userList.value = res.data.data
  }
}
onMounted(() => {
  userListData()
})
</script>

<style lang="scss" scoped></style>
