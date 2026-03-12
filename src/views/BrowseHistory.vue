vue
<template>
  <div class="browse-history">
    <div class="history-header">
      <h2>浏览记录</h2>
      <el-button 
        type="danger" 
        link 
        :disabled="historyList.length === 0"
        @click="handleClearAll"
      >
        清空所有记录
      </el-button>
    </div>
    
    <div v-if="historyList.length === 0" class="empty-container">
      <el-empty description="暂无浏览记录" />
    </div>
    
    <div v-else class="history-list">
      <div 
        v-for="item in historyList" 
        :key="item.id"
        class="history-item"
        @click="handleReadNews(item.newsId)"
      >
        <div class="news-title">{{ item.newsTitle }}</div>
        <div class="history-meta">
          <span class="browse-time">浏览时间: {{ formatTime(item.browseTime) }}</span>
          <el-button 
            type="danger" 
            link 
            size="small"
            @click.stop="handleRemove(item.id)"
          >
            删除
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/userStore'
import { getBrowseHistory, clearBrowseHistory, removeHistoryItem } from '@/api/user'

const router = useRouter()
const userStore = useUserStore()
const historyList = ref([])
const loading = ref(false)

const loadBrowseHistory = async () => {
  if (!userStore.token) return
  
  loading.value = true
  try {
    const response = await getBrowseHistory()
    if (response.code === 200) {
      historyList.value = response.data || []
    }
  } catch (error) {
    console.error('加载浏览记录失败:', error)
  } finally {
    loading.value = false
  }
}

const formatTime = (time) => {
  if (!time) return '未知'
  return new Date(time).toLocaleString()
}

const handleReadNews = (newsId) => {
  router.push(`/news/${newsId}`)
}

const handleRemove = async (historyId) => {
  try {
    await ElMessageBox.confirm('确定要删除这条记录吗？', '提示', {
      type: 'warning'
    })
    
    const response = await removeHistoryItem(historyId)
    if (response.code === 200) {
      ElMessage.success('删除成功')
      loadBrowseHistory() // 重新加载
    } else {
      ElMessage.error(response.message || '删除失败')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

const handleClearAll = async () => {
  try {
    await ElMessageBox.confirm('确定要清空所有浏览记录吗？', '提示', {
      type: 'warning'
    })
    
    const response = await clearBrowseHistory()
    if (response.code === 200) {
      ElMessage.success('清空成功')
      historyList.value = []
    } else {
      ElMessage.error(response.message || '清空失败')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('清空失败')
    }
  }
}

onMounted(() => {
  if (!userStore.token) {
    ElMessage.warning('请先登录')
    router.push('/')
    return
  }
  loadBrowseHistory()
})
</script>

<style scoped>
.browse-history {
  max-width: 800px;
  margin: 0 auto;
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.history-header h2 {
  color: #333;
  font-size: 24px;
  margin: 0;
}

.empty-container {
  padding: 60px 0;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-item {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid #e4e7ed;
}

.history-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-color: #409eff;
}

.news-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
  line-height: 1.4;
}

.history-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #666;
}
</style>