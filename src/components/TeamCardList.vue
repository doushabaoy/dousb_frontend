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
        <div>{{ `队伍人数:${team.hasJoinNum} / ${team.maxNum}` }}</div>
        <div style="margin-top: 10px; margin-bottom: 10px">
          <van-progress
            :percentage="(team.maxNum > 0 ? (team.hasJoinNum / team.maxNum) * 100 : 0).toFixed(0)"
            stroke-width="7"
            :show-pivot="false"
          />
        </div>
        <div v-if="team.expireTime">{{ '过期时间: ' + team.expireTime }}</div>
        <div v-if="team.createTime">{{ '创建时间: ' + team.createTime }}</div>
      </template>

      <template #footer>
        <!-- 非创建者且未加入：显示加入按钮 -->
        <van-button
          v-if="team.userId !== currentUser?.id && !team.hasJoin"
          type="primary"
          size="small"
          @click="handleJoinClick(team)"
        >
          加入队伍
        </van-button>

        <!-- 2. 非创建者且已加入：显示退出队伍按钮（核心修改） -->
        <van-button
          v-else-if="currentUser?.id !== team.userId && team.hasJoin"
          type="warning"
          size="small"
          @click="handleQuitClick(team.id)"
        >
          退出队伍
        </van-button>

        <!-- 创建者：显示管理按钮组（不显示已加入按钮） -->
        <div v-else>
          <van-button type="success" size="small" @click="handleUpdateClick(team.id)">
            更新队伍
          </van-button>
          <van-button type="danger" size="small" @click="handleDeleteClick(team.id)">
            解散队伍
          </van-button>
        </div>
      </template>
    </van-card>
    <!-- 密码弹出层 -->
    <van-popup
      v-model:show="popup.show"
      class="password-popup"
      round
      closeable
      :close-on-click-overlay="false"
      transition="fade"
    >
      <div class="popup-content">
        <h3 class="popup-title">加入加密队伍</h3>
        <p class="popup-subtitle">该队伍为加密状态，请输入密码验证</p>

        <form @submit.prevent="confirmJoin" class="password-form">
          <van-field
            v-model="popup.password"
            type="password"
            placeholder="请输入队伍密码"
            clearable
            required
            class="password-field"
            :rules="[{ required: true, message: '请输入密码' }]"
          >
            <template #icon>
              <van-icon name="arrow" color="#8c8c8c" size="18" />
            </template>
          </van-field>

          <div class="button-group">
            <van-button type="primary" size="small" block native-type="submit">
              确认加入
            </van-button>
            <van-button size="small" block plain @click="popup.show = false"> 取消 </van-button>
          </div>
        </form>
      </div>
    </van-popup>
  </div>
</template>

<script lang="ts" setup>
import { deleteTeamApi, joinTeamApi, quitTeamApi } from '@/apis/team'
import { TeamStatus } from '@/constants/team'
import router from '@/router'
import { useUserStore } from '@/stores/user'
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
  if (res.data.code === 0 && res.data.data) {
    showSuccessToast('加入成功')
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
}

/**
 * 处理退出队伍
 */
const handleQuitClick = async (id: number) => {
  const res = await quitTeamApi(id)
  if (res.data.code === 0) {
    showSuccessToast('退出成功')
  } else {
    showFailToast(res.data.description)
  }
}
/**
 * 处理解散队伍
 */
const handleDeleteClick = async (id: number) => {
  const res = await deleteTeamApi(id)
  if (res.data.code === 0) {
    showSuccessToast('解散成功')
  } else {
    showFailToast(res.data.description)
  }
}
</script>

<style lang="scss" scoped>
#teamList :deep(.van-image__img) {
  object-fit: unset;
  height: 120px;
}
.password-popup {
  width: 90%;
  max-width: 260px;
  padding: 0;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

  .popup-content {
    padding: 24px 20px;
  }

  .popup-title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin: 0 0 8px 0;
    text-align: center;
  }

  .popup-subtitle {
    font-size: 13px;
    color: #666;
    text-align: center;
    margin: 0 0 24px 0;
    line-height: 1.5;
  }

  .password-form {
    width: 100%;
  }

  .password-field {
    margin-bottom: 20px;
    --van-field-input-height: 50px;
    --van-field-font-size: 15px;

    &:focus-within {
      --van-field-active-border-color: var(--van-primary-color);
    }
  }

  .button-group {
    display: flex;
    gap: 12px;
  }
}
</style>
