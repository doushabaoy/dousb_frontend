<template>
  <div>
    <van-form @submit="onSubmit">
      <van-cell-group inset>
        <van-field
          v-model="addTeamData.name"
          name="队伍名"
          label="队伍名"
          placeholder="请输入队伍名"
          :rules="[{ required: true, message: '请输入队伍名' }]"
        />
      </van-cell-group>
      <van-cell-group inset>
        <van-field
          v-model="addTeamData.description"
          rows="2"
          autosize
          label="队伍描述"
          type="textarea"
          maxlength="512"
          placeholder="请输入队伍描述"
          show-word-limit
        />
      </van-cell-group>
      <van-cell-group inset>
        <van-field
          v-model="addTeamData.expireTime"
          is-link
          readonly
          name="datePicker"
          label="过期时间"
          placeholder="请选择过期时间"
          @click="showPicker = true"
        />
        <van-popup v-model:show="showPicker" destroy-on-close position="bottom">
          <van-date-picker
            type="datetime"
            show-seconds
            :model-value="pickerValue"
            @confirm="onConfirm"
            @cancel="showPicker = false"
            :min-date="minDate"
          />
        </van-popup>
      </van-cell-group>
      <van-cell-group inset>
        <van-field name="stepper" label="最大人数">
          <template #input>
            <van-stepper v-model="addTeamData.maxNum" min="1" max="20" />
          </template>
        </van-field>
      </van-cell-group>
      <van-cell-group inset>
        <van-field name="radio" label="队伍状态">
          <template #input>
            <van-radio-group v-model="addTeamData.status" direction="horizontal">
              <van-radio name="0">公开</van-radio>
              <van-radio name="1">私有</van-radio>
              <van-radio name="2">加密</van-radio>
            </van-radio-group>
          </template>
        </van-field>
      </van-cell-group>
      <van-cell-group inset v-if="Number(addTeamData.status) === 2">
        <van-field
          v-model="addTeamData.password"
          type="password"
          label="密码"
          placeholder="请输入队伍密码"
          :rules="[{ required: Number(addTeamData.status) === 2, message: '请输入密码' }]"
          autocomplete="new-password"
        />
      </van-cell-group>
      <div style="margin: 16px">
        <van-button round block type="primary" native-type="submit"> 更新 </van-button>
      </div>
    </van-form>
  </div>
</template>

<script lang="ts" setup>
import { getTeamByIdApi, updateTeamApi } from '@/apis/team'
import type { TeamType } from '@/models/team'
import { showFailToast, showSuccessToast } from 'vant'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import router from '../../router'

const addTeamData = ref<TeamType>({})
const route = useRoute()
const id = Number(route.query.id)
/**
 * 获取修改队伍的信息
 */
const getTeamInfo = async () => {
  if (id <= 0) {
    showFailToast('队伍不存在')
    return
  }
  const res = await getTeamByIdApi(id)
  if (res.data.code === 0 && res.data.data) {
    addTeamData.value = res.data.data
  } else {
    showFailToast(res.data.data.description)
  }
}
// 时间选择器
const showPicker = ref(false)
const pickerValue = ref([])
const minDate = ref(new Date())
const onConfirm = ({ selectedValues }) => {
  addTeamData.value.expireTime = selectedValues
  pickerValue.value = selectedValues
  showPicker.value = false
}
/**
 * 提交更新表单
 */
const onSubmit = async () => {
  const postData = {
    ...addTeamData.value,
    status: Number(addTeamData.value.status),
  }
  const res = await updateTeamApi(postData)
  if (res.data.code === 0 && res.data.data) {
    showSuccessToast('更新成功')
    router.push('/team')
  } else {
    showFailToast('更新失败')
  }
}
onMounted(() => {
  getTeamInfo()
})
</script>

<style lang="scss" scoped></style>
