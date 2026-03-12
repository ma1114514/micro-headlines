<template>
  <div class="news-list">
    <div v-if="loading" class="loading-container">
      <el-skeleton :rows="5" animated />
    </div>
    
    <template v-else>
      <div v-if="newsList.length === 0" class="empty-container">
        <el-empty description="暂无新闻" />
      </div>
      
      <NewsCard
        v-for="news in newsList"
        :key="news.id"
        :news="news"
        @read="handleRead"
        @edit="$emit('edit', $event)"
        @delete="$emit('delete', $event)"
      />
    </template>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
import { useRouter } from 'vue-router'
import NewsCard from './NewsCard.vue'

defineProps({
  newsList: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})

defineEmits(['edit', 'delete'])

const router = useRouter()

const handleRead = (newsId) => {
  router.push(`/news/${newsId}`)
}
</script>

<style scoped>
.news-list {
  min-height: 400px;
}

.loading-container {
  padding: 20px;
}

.empty-container {
  padding: 60px 0;
}
</style>