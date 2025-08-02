// src/stores/user.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UserType } from '../models/user'

export const useUserStore = defineStore('user', () => {
  // 响应式存储当前用户信息（初始为null）
  const currentUser = ref<UserType | null>(null)

  // 设置当前用户（登录时调用）
  const setCurrentUser = (user: UserType | null) => {
    currentUser.value = user
    // 持久化到localStorage，防止刷新丢失
    localStorage.setItem('currentUser', JSON.stringify(user))
  }

  // 获取当前用户（自动从localStorage恢复）
  const getCurrentUser = (): UserType | null => {
    if (!currentUser.value) {
      const stored = localStorage.getItem('currentUser')
      if (stored) {
        currentUser.value = JSON.parse(stored)
      }
    }
    return currentUser.value
  }

  return {
    currentUser,
    setCurrentUser,
    getCurrentUser,
  }
})
