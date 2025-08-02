<template>
  <div id="teamList">
    <van-card
      v-for="team in props.teamList"
      :key="team.id"
      :title="team.name"
      :desc="team.description"
      :thumb="momo"
    >
      <!-- 标签渲染 -->
      <template #tags>
        <van-tag plain type="danger" style="margin-right: 8px; margin-top: 8px; margin-bottom: 8px">
          {{ TeamStatus[team.status] }}
        </van-tag>
      </template>
      <template #bottom>
        <div>{{ '最大人数: ' + team.maxNum }}</div>
        <div v-if="team.expireTime">{{ '过期时间: ' + formatTime(team.expireTime) }}</div>
        <div v-if="team.createTime">{{ '创建时间: ' + formatTime(team.createTime) }}</div>
      </template>

      <template #footer>
        <van-button type="primary" size="small" plain @click="handleJoinClick(team)">
          加入队伍
        </van-button>
        <van-button
          v-if="currentUser && team.userId === currentUser.id"
          type="success"
          size="small"
          plain
          @click="handleUpdateClick(team)"
        >
          更新队伍
        </van-button>
      </template>
    </van-card>
    <!-- 密码弹出层 -->
    <van-popup v-model:show="popup.show" :style="{ padding: '20px' }" title="输入队伍密码">
      <form @submit.prevent="confirmJoin">
        <van-field
          v-model="popup.password"
          type="password"
          placeholder="请输入队伍密码"
          clearable
          required
          style="margin-bottom: 20px"
        />
        <div style="display: flex; gap: 10px">
          <van-button type="primary" size="small" block native-type="submit">确认加入</van-button>
          <van-button size="small" block @click="popup.show = false">取消</van-button>
        </div>
      </form>
    </van-popup>
  </div>
</template>

<script lang="ts" setup>
import { joinTeamApi } from '@/apis/team'
import { TeamStatus } from '@/constants/team'
import { useUserStore } from '@/stores/user'
import dayjs from 'dayjs'
import { showFailToast, showSuccessToast } from 'vant'
import { defineProps, ref } from 'vue'
import momo from '../assets/OIP-C.jpg'
import type { TeamType } from '../models/team'
import type { UserType } from '../models/user'

const userStore = useUserStore()
const currentUser: UserType | null = userStore.getCurrentUser()

// 接收父组件传递的队伍列表
const props = defineProps({
  teamList: {
    type: Array as () => TeamType[],
    required: true,
    default: () => [],
  },
})

// 密码弹出层相关状态
const popup = ref({
  show: false,
  password: '',
  teamId: 0,
})

/**
 * 处理加入队伍点击事件
 */
const handleJoinClick = (team: TeamType) => {
  // 加密队伍（状态为2）需要弹出密码框
  if (team.status === 2) {
    popup.value = {
      show: true,
      password: '',
      teamId: team.id,
    }
  } else {
    // 公开队伍（状态为0）直接加入
    doJoinTeam(team.id)
  }
}

/**
 * 确认密码并加入队伍
 */
const confirmJoin = async () => {
  if (!popup.value.password) {
    showFailToast('请输入密码')
    return
  }
  doJoinTeam(popup.value.teamId, popup.value.password)
  popup.value.show = false
}

/**
 * 加入队伍核心逻辑
 */
const doJoinTeam = async (teamId: number, password?: string) => {
  const res = await joinTeamApi({ teamId, password })
  console.log(res)
  if (res.data.code === 0 && res.data.data) {
    showSuccessToast('加入成功')
  } else {
    showFailToast(res.data.description)
  }
}

/**
 * 处理更新队伍点击事件
 */
const handleUpdateClick = (team: TeamType) => {
  console.log(team)
}

/**
 * 格式化时间
 */
const formatTime = (time: Date) => {
  return dayjs(time).format('YYYY-MM-DD HH:mm:ss')
}
</script>

<style lang="scss" scoped>
#teamList :deep(.van-image__img) {
  object-fit: unset;
  height: 120px;
}
</style>
