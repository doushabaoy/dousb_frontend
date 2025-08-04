<template>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
        v-model="editUser.currentName"
        :label="editUser.editName"
        :placeholder="`请输入${editUser.editName}`"
      />
    </van-cell-group>
    <div style="margin: 16px">
      <van-button round block type="primary" native-type="submit"> 提交 </van-button>
    </div>
  </van-form>
</template>

<script lang="ts" setup>
import { showFailToast, showSuccessToast } from 'vant'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { updateUserApi } from '../../apis/user'
import router from '../../router'
const route = useRoute()
const editUser = ref({
  editKey: route.query.editKey,
  currentName: route.query.currentName,
  editName: route.query.editName,
})
const onSubmit = async () => {
  const updateUser = {
    //传递需要修改的用户id
    id: route.query.userId,
    //传递需要修改的属性
    [editUser.value.editKey]: editUser.value.currentName,
  }
  const res = await updateUserApi(updateUser)
  if (res) {
    showSuccessToast('修改成功')
    router.push({ path: '/user' })
  } else {
    showFailToast('修改失败')
  }
}
</script>

<style lang="scss" scoped></style>
