<template>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
        v-model="userAccount"
        name="userAccount"
        label="账号"
        colon
        placeholder="请输入您的账号"
        autocomplete="userAccount"
        :rules="[{ required: true, message: '请填写账号' }]"
      />
      <van-field
        v-model="userPassword"
        type="password"
        name="userPassword"
        label="密码"
        colon
        placeholder="请输入您的密码"
        autocomplete="userPassword"
        :rules="[{ required: true, message: '请填写密码' }]"
      />
    </van-cell-group>
    <div style="margin: 16px">
      <van-button round block type="primary" native-type="submit"> 登录 </van-button>
    </div>
  </van-form>
</template>

<script lang="ts" setup>
import { userLoginApi } from '@/apis/user'
import type { UserType } from '@/models/user'
import { useUserStore } from '@/stores/user'
import { showFailToast, showSuccessToast } from 'vant'
import { ref } from 'vue'
import router from '../../router'
const userAccount = ref('')
const userPassword = ref('')
const userStore = useUserStore()
const onSubmit = async () => {
  const res = await userLoginApi(userAccount.value, userPassword.value)
  if (res.data.code === 0 && res.data.data) {
    const userInfo: UserType = res.data.data
    userStore.setCurrentUser(userInfo)
    showSuccessToast('登录成功')
    router.push('/')
  } else {
    showFailToast('登录失败')
  }
}
</script>

<style lang="scss" scoped></style>
