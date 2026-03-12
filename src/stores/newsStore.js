import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNewsStore = defineStore('news', () => {
  const newsList = ref([])
  const currentPage = ref(1)
  const totalPages = ref(0)
  const pageSize = ref(10)
  
  const setNewsList = (news) => {
    newsList.value = news
  }
  
  const setPagination = (pagination) => {
    currentPage.value = pagination.currentPage
    totalPages.value = pagination.totalPages
    pageSize.value = pagination.pageSize
  }
  
  return {
    newsList,
    currentPage,
    totalPages,
    pageSize,
    setNewsList,
    setPagination
  }
})