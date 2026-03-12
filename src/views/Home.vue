vue
<template>
  <div class="home">
    <!-- 新闻列表 -->
    <NewsList 
      :news-list="newsStore.newsList"
      :loading="loading"
      @edit="handleEditNews"
      @delete="handleDeleteNews"
    />
    
    <!-- 分页 -->
    <Pagination
      v-if="newsStore.totalPages > 1"
      :current-page="newsStore.currentPage"
      :total-pages="newsStore.totalPages"
      @page-change="handlePageChange"
    />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useNewsStore } from '@/stores/newsStore'
import { getNewsList } from '@/api/news'
import NewsList from '@/components/news/NewsList.vue'
import Pagination from '@/components/common/Pagination.vue'

const newsStore = useNewsStore()
const loading = ref(false)

const loadNews = async (page = 1) => {
  loading.value = true
  try {
    const response = await getNewsList({
      page,
      pageSize: newsStore.pageSize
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
    console.error('加载新闻失败:', error)
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page) => {
  loadNews(page)
}

const handleEditNews = (news) => {
  // 编辑新闻逻辑
  console.log('编辑新闻:', news)
}

const handleDeleteNews = async (id) => {
  // 删除新闻逻辑
  console.log('删除新闻:', id)
}

onMounted(() => {
  loadNews()
})
</script>

<style scoped>
.home {
  max-width: 800px;
  margin: 0 auto;
}
</style>