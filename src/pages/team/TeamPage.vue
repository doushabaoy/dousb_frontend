<template>
  <div id="teamPage">
    <van-search v-model="searchText" show-action placeholder="搜索队伍" @search="onSearch" />
    <van-tabs v-model:active="active" @change="onTabChange">
      <van-tab title="公开" name="public" />
      <van-tab title="加密" name="private" />
    </van-tabs>
    <div v-if="!teamList || teamList.length < 1">
      <van-empty description="数据为空" />
      <!-- 空状态内容 -->
      <div class="empty-state-container">
        <!-- 引导文案 -->
        <div class="empty-state-text">
          <p class="main-text">还没有队伍呢～</p>
          <p class="sub-text">点击下方按钮，创建你的首个团队吧！</p>
        </div>
        <van-button type="primary" @click="toAddTeam" class="create-team-btn">创建队伍</van-button>
      </div>
    </div>
    <TeamCardList :teamList="teamList" />
  </div>
</template>

<script lang="ts" setup>
import { getTeamListApi } from '@/apis/team'
import { showFailToast } from 'vant'
import { onMounted, ref } from 'vue'
import TeamCardList from '../../components/TeamCardList.vue'
import router from '../../router'

const active = ref('public')
const teamList = ref([])
const searchText = ref('')

const toAddTeam = () => {
  router.push('/team/add')
}
/**
 * 获取队伍列表
 */
const listTeam = async (val = '', status = 0) => {
  const res = await getTeamListApi({ pageNum: 1, searchText: val, status })
  if (res.data.code === 0) {
    teamList.value = res.data.data
  } else {
    showFailToast(res.data.data.description)
  }
}
/**
 * 搜索队伍
 * @param val 搜索内容
 */
const onSearch = (val: any) => {
  listTeam(val)
}

/**
 * 切换标签
 */
const onTabChange = (name: string) => {
  if (name === 'public') {
    listTeam(searchText.value, 0)
  } else {
    listTeam(searchText.value, 2)
  }
}
onMounted(() => {
  listTeam()
})
</script>

<style lang="scss" scoped>
.empty-state-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  margin-top: -50px;
}
.empty-state-text {
  text-align: center;
  margin-bottom: 20px;
  animation: fadeInUp 1s ease-out;
}

.main-text {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
}

.sub-text {
  font-size: 12px;
  color: #666;
  line-height: 1.5;
}

.create-team-btn {
  width: 80%;
  max-width: 300px;
  height: 50px;
  font-size: 16px;
  padding: 0 20px;
  animation: pulse 2s infinite;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(55, 142, 241, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(55, 142, 241, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(55, 142, 241, 0);
  }
}
</style>
