vue
<template>
  <div class="search-page">
    <div class="search-header">
      <h2>搜索结果</h2>
      <p v-if="searchKeyword">关键词: "{{ searchKeyword }}"</p>
    </div>
    
    <NewsList 
      :news-list="newsStore.newsList"
      :loading="loading"
      @edit="handleEditNews"
      @delete="handleDeleteNews"
    />
    
    <Pagination
      v-if="newsStore.totalPages > 1"
      :current-page="newsStore.currentPage"
      :total-pages="newsStore.totalPages"
      @page-change="handlePageChange"
    />
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useNewsStore } from '@/stores/newsStore'
import { searchNews } from '@/api/news'
import NewsList from '@/components/news/NewsList.vue'
import Pagination from '@/components/common/Pagination.vue'

const route = useRoute()
const newsStore = useNewsStore()
const loading = ref(false)

const searchKeyword = computed(() => {
  return route.query.keyword || ''
})

const loadSearchResults = async (page = 1) => {
  if (!searchKeyword.value) return
  
  loading.value = true
  try {
    const response = await searchNews({
      page,
      pageSize: newsStore.pageSize,
      keyword: searchKeyword.value
    })
    
    if (response.code === 200) {
      newsStore.setNewsList(response.data.list)
      newsStore.setPagination({
        currentPage: page,
        totalPages: response.data.totalPages,
        pageSize: newsStore.pageSize
      })
    }
  } catch (error) {
    console.error('搜索新闻失败:', error)
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page) => {
  loadSearchResults(page)
}

const handleEditNews = (news) => {
  console.log('编辑新闻:', news)
}

const handleDeleteNews = async (id) => {
  console.log('删除新闻:', id)
}

onMounted(() => {
  loadSearchResults()
})
</script>

<style scoped>
.search-page {
  max-width: 800px;
  margin: 0 auto;
}

.search-header {
  margin-bottom: 24px;
  text-align: center;
}

.search-header h2 {
  color: #333;
  font-size: 24px;
  margin-bottom: 8px;
}

.search-header p {
  color: #666;
  font-size: 14px;
}
</style>