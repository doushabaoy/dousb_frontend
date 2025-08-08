<template>
  <div id="teamPage">
    <form action="/">
      <van-search v-model="searchText" show-action placeholder="搜索队伍" @search="onSearch" />
    </form>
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
import { getCreateTeamListApi } from '@/apis/team'
import { showFailToast } from 'vant'
import { onMounted, ref } from 'vue'
import TeamCardList from '../../components/TeamCardList.vue'
import router from '../../router'
const toAddTeam = () => {
  router.push('/team/add')
}
const teamList = ref([])
const searchText = ref('')

/**
 * 获取队伍列表
 */
const listTeam = async (val = '') => {
  const res = await getCreateTeamListApi({ pageNum: 1, searchText: val })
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
