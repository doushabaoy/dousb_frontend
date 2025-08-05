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
        <div v-if="team.expireTime">{{ '过期时间: ' + team.expireTime }}</div>
        <div v-if="team.createTime">{{ '创建时间: ' + team.createTime }}</div>
      </template>

      <template #footer>
        <!-- 非创建者且未加入：显示加入按钮 -->
        <van-button
          v-if="currentUser && team.userId !== currentUser.id && !isJoined(team.id)"
          type="primary"
          size="small"
          plain
<<<<<<< HEAD
          @click="handleJoinClick(team)"
=======
          @click="handleUpdateClick(team.id)"
>>>>>>> 92c3caea81730e6f29c2a57eae45ad46d4de8764
        >
          加入队伍
        </van-button>

        <!-- 非创建者但已加入：显示已加入按钮（禁用） -->
        <van-button
          v-else-if="currentUser && team.userId !== currentUser.id && isJoined(team.id)"
          type="info"
          size="small"
          plain
          disabled
        >
          已加入
        </van-button>

        <!-- 创建者：显示管理按钮组（不显示已加入按钮） -->
        <div v-if="currentUser && team.userId === currentUser.id">
          <van-button type="success" size="small" plain @click="handleUpdateClick(team.id)">
            更新队伍
          </van-button>
          <van-button type="warning" size="small" plain @click="handleQuitClick(team.id)">
            退出队伍
          </van-button>
          <van-button type="danger" size="small" plain @click="handleDeleteClick(team.id)">
            解散队伍
          </van-button>
        </div>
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
import { deleteTeamApi, getJoinTeamListApi, joinTeamApi, quitTeamApi } from '@/apis/team'
import { TeamStatus } from '@/constants/team'
import router from '@/router'
import { useUserStore } from '@/stores/user'
import { showFailToast, showSuccessToast } from 'vant'
import { computed, defineProps, onMounted, ref } from 'vue'
import momo from '../assets/OIP-C.jpg'
import type { TeamType } from '../models/team'
import type { UserType } from '../models/user'

const teamJoinTeamList = ref<TeamType[]>([])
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
  if (res.data.code === 0 && res.data.data) {
    showSuccessToast('加入成功')
    if (currentUser) {
      // 刷新已加入队伍列表
      listJoinTeam()
    }
  } else {
    showFailToast(res.data.description)
  }
}

/**
 * 处理更新队伍点击事件
 */
const handleUpdateClick = (id: number) => {
  router.push({
    path: '/team/update',
    query: {
      id,
    },
  })
<<<<<<< HEAD
}

/**
 * 处理退出队伍
 */
const handleQuitClick = async (id: number) => {
  const res = await quitTeamApi(id)
  console.log('退出队伍', res)
  if (res.data.code === 0) {
    showSuccessToast('退出成功')
  } else {
    showFailToast(res.data.description)
  }
=======
>>>>>>> 92c3caea81730e6f29c2a57eae45ad46d4de8764
}
/**
 * 处理解散队伍
 */
const handleDeleteClick = async (id: number) => {
  const res = await deleteTeamApi(id)
  console.log('解散队伍', res)
  if (res.data.code === 0) {
    showSuccessToast('解散成功')
  } else {
    showFailToast(res.data.description)
  }
}

/**
 * 获取登录用户已加入队伍列表
 */
const listJoinTeam = async (val = '') => {
  const res = await getJoinTeamListApi({ pageNum: 1, searchText: val })
  if (res.data.code === 0) {
    teamJoinTeamList.value = res.data.data
  } else {
    showFailToast(res.data.data.description)
  }
}

/**
 * 判断当前用户是否已加入指定队伍
 */
const joinedTeamIds = computed(() => {
  return teamJoinTeamList.value.map((team) => team.id)
})
const isJoined = (teamId: number) => {
  return joinedTeamIds.value.includes(teamId)
}
onMounted(() => {
  listJoinTeam()
})
</script>

<style lang="scss" scoped>
#teamList :deep(.van-image__img) {
  object-fit: unset;
  height: 120px;
}
</style>
