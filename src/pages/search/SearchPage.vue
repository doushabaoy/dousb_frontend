<template>
  <form action="/">
    <van-search
      v-model="searchText"
      show-action
      placeholder="请输入搜索关键词"
      @search="onSearch"
      history
    >
      <template #action>
        <div @click="onCancel">取消</div>
      </template>
    </van-search>
    <van-divider content-position="left">已选标签</van-divider>
    <div v-if="activeIds.length === 0">请选择标签</div>
    <van-row gutter="20">
      <van-col v-for="tag in activeIds" :key="tag">
        <van-tag :show="show" closeable size="large" plain type="primary" @close="doClose(tag)">
          {{ tag }}
        </van-tag></van-col
      >
    </van-row>

    <van-divider content-position="left" />
    <van-tree-select
      v-model:active-id="activeIds"
      v-model:main-active-index="activeIndex"
      :items="tagList"
    />
    <van-button block type="primary" color="#2563EB" @click="goSearch" style="margin-top: 16px"
      >搜索伙伴</van-button
    >
  </form>
</template>

<script lang="ts" setup>
import router from '@/router'
import { ref } from 'vue'
const searchText = ref('')
//标签列表
const orginTagList = [
  {
    text: '性别',
    children: [
      { text: '男', id: '男' },
      { text: '女', id: '女' },
    ],
  },
  {
    text: '年级',
    children: [
      { text: '大一', id: '大一' },
      { text: '大二', id: '大二' },
    ],
  },
]
//原数组对象备份
const tagList = ref(orginTagList)
const onSearch = () => {
  tagList.value = orginTagList.map((parentTag) => {
    const tempChildren = [...parentTag.children]
    const tempParentTag = { ...parentTag }
    tempParentTag.children = tempChildren.filter((item) => item.text.includes(searchText.value))
    return tempParentTag
  })
}
const onCancel = () => {
  searchText.value = ''
  tagList.value = orginTagList
}
const show = ref(true)
//已选择的标签
const activeIds = ref([])
const activeIndex = ref(0)

//删除标签
const doClose = (tag: string[]) => {
  activeIds.value = activeIds.value.filter((item) => {
    return item !== tag
  })
}
//跳转搜索结果
const goSearch = () => {
  router.push({
    path: '/user/list',
    query: {
      tag: activeIds.value,
    },
  })
}
</script>

<style lang="scss" scoped></style>
