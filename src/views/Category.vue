vue
<template>
  <div class="category-page">
    <div class="category-header">
      <h2>{{ currentCategoryLabel }}新闻</h2>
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
import { getNewsList } from '@/api/news'
import NewsList from '@/components/news/NewsList.vue'
import Pagination from '@/components/common/Pagination.vue'

const route = useRoute()
const newsStore = useNewsStore()
const loading = ref(false)

const categoryMap = {
  news: '新闻',
  sports: '体育', 
  entertainment: '娱乐',
  tech: '科技',
  other: '其他'
}

const currentCategoryLabel = computed(() => {
  return categoryMap[route.params.type] || '新闻'
})

const loadCategoryNews = async (page = 1) => {
  loading.value = true
  try {
    const response = await getNewsList({
      page,
      pageSize: newsStore.pageSize,
      category: route.params.type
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
    console.error('加载分类新闻失败:', error)
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page) => {
  loadCategoryNews(page)
}

const handleEditNews = (news) => {
  console.log('编辑新闻:', news)
}

const handleDeleteNews = async (id) => {
  console.log('删除新闻:', id)
}

onMounted(() => {
  loadCategoryNews()
})
</script>

<style scoped>
.category-page {
  max-width: 800px;
  margin: 0 auto;
}

.category-header {
  margin-bottom: 24px;
  text-align: center;
}

.category-header h2 {
  color: #333;
  font-size: 24px;
}
</style>