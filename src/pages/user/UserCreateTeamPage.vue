<template>
<<<<<<< HEAD
  <div id="teamPage">
    <form action="/">
      <van-search v-model="searchText" show-action placeholder="搜索队伍" @search="onSearch" />
    </form>

    <van-button type="primary" @click="toAddTeam">创建队伍</van-button>
    <TeamCardList :teamList="teamList" />
    <van-empty v-if="!teamList || teamList.length < 1" description="数据为空" />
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
=======
  <div>创建的队伍</div>
</template>

<script lang="ts" setup></script>
>>>>>>> 92c3caea81730e6f29c2a57eae45ad46d4de8764

<style lang="scss" scoped></style>
