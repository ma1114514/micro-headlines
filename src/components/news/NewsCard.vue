<template>
  <div class="news-card">
    <div class="news-header">
      <h3 class="news-title">{{ news.title }}</h3>
      <div class="news-meta">
        <el-tag :type="getCategoryType(news.category)" size="small">
          {{ getCategoryLabel(news.category) }}
        </el-tag>
        <span class="views">浏览: {{ news.views }}</span>
        <span class="time">{{ formatTime(news.createTime) }}</span>
      </div>
    </div>
    
    <div class="news-actions">
      <el-button type="primary" link @click="$emit('read', news.id)">
        阅读文章
      </el-button>
      
      <!-- 只有作者可以编辑和删除 -->
      <template v-if="isAuthor">
        <el-button type="warning" link @click="$emit('edit', news)">
          修改
        </el-button>
        <el-button type="danger" link @click="$emit('delete', news.id)">
          删除
        </el-button>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '@/stores/userStore'

const props = defineProps({
  news: {
    type: Object,
    required: true
  }
})

defineEmits(['read', 'edit', 'delete'])

const userStore = useUserStore()

const isAuthor = computed(() => {
  return userStore.userInfo && userStore.userInfo.id === props.news.authorId
})

const categories = {
  news: { label: '新闻', type: 'primary' },
  sports: { label: '体育', type: 'success' },
  entertainment: { label: '娱乐', type: 'warning' },
  tech: { label: '科技', type: 'info' },
  other: { label: '其他', type: '' }
}

const getCategoryLabel = (category) => {
  return categories[category]?.label || '未知'
}

const getCategoryType = (category) => {
  return categories[category]?.type || ''
}

const formatTime = (time) => {
  const now = new Date()
  const createTime = new Date(time)
  const diff = now - createTime
  
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 60) {
    return `${minutes}分钟前`
  } else if (hours < 24) {
    return `${hours}小时前`
  } else {
    return `${days}天前`
  }
}
</script>

<style scoped>
.news-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s;
}

.news-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.news-header {
  margin-bottom: 12px;
}

.news-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
  line-height: 1.4;
}

.news-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: #666;
}

.views,
.time {
  display: flex;
  align-items: center;
}

.news-actions {
  display: flex;
  gap: 16px;
}
</style>