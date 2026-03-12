// src/stores/userStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  const token = ref(localStorage.getItem('token') || '')
  
  const setUserInfo = (info) => {
    userInfo.value = info
  }
  
  const setToken = (newToken) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }
  
  const logout = () => {
    userInfo.value = null
    token.value = ''
    localStorage.removeItem('token')
  }
  
  
  return {
    userInfo,
    token,
    setUserInfo,
    setToken,
    logout
  }
})
// 获取我的新闻
export const getMyNews = () => {
  return Request.get('/user/my-news')
}

// 获取浏览记录
export const getBrowseHistory = () => {
  return Request.get('/user/browse-history')
}

// 清空浏览记录
export const clearBrowseHistory = () => {
  return Request.delete('/user/browse-history')
}

// 删除单条浏览记录
export const removeHistoryItem = (id) => {
  return Request.delete(`/user/browse-history/${id}`)
}