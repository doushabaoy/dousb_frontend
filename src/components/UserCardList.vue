<template>
  <van-skeleton
    title
    avatar
    :row="3"
    animate
    :loading="loading"
    v-for="user in userList"
    :key="user.id"
  >
    <van-card :title="user.userName" :desc="user.profile" :thumb="user.avatarUrl">
      <!-- 标签渲染 -->
      <template #tags>
        <van-tag
          plain
          text-color="#3B82F6"
          v-for="(tag, index) in user.tags"
          :key="index"
          style="margin-right: 8px; margin-top: 8px"
          >{{ tag }}</van-tag
        >
      </template>
      <template #footer>
        <van-button size="mini" color="#A855F7">联系我</van-button>
      </template>
    </van-card>
  </van-skeleton>
</template>

<script lang="ts" setup>
import type { UserType } from '@/models/user'
import { defineProps } from 'vue'

// 仅接收父组件传递的userList，不自己请求
const props = defineProps({
  userList: {
    type: Array as () => UserType[],
    required: true,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: true,
  },
})
</script>

<style lang="scss" scoped></style>
