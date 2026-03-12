vue
<template>
  <div class="user-center">
    <div class="user-header">
      <h2>个人中心</h2>
    </div>
    
    <el-card class="user-info-card">
      <template #header>
        <div class="card-header">
          <span>基本信息</span>
        </div>
      </template>
      
      <div class="user-info">
        <div class="info-item">
          <label>用户名：</label>
          <span>{{ userStore.userInfo?.username || '未知' }}</span>
        </div>
        <div class="info-item">
          <label>用户ID：</label>
          <span>{{ userStore.userInfo?.id || '未知' }}</span>
        </div>
        <div class="info-item">
          <label>注册时间：</label>
          <span>{{ formatTime(userStore.userInfo?.createTime) }}</span>
        </div>
      </div>
    </el-card>

    <el-card class="user-stats-card">
      <template #header>
        <div class="card-header">
          <span>数据统计</span>
        </div>
      </template>
      
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-value">{{ userStats.publishedCount || 0 }}</div>
          <div class="stat-label">发布新闻</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">{{ userStats.totalViews || 0 }}</div>
          <div class="stat-label">总浏览数</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">{{ userStats.likesCount || 0 }}</div>
          <div class="stat-label">获赞数</div>
        </div>
      </div>
    </el-card>

    <el-card class="recent-news-card">
      <template #header>
        <div class="card-header">
          <span>最近发布的新闻</span>
        </div>
      </template>
      
      <NewsList 
        :news-list="myNewsList"
        :loading="loading"
        @edit="handleEditNews"
        @delete="handleDeleteNews"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/userStore'
import { getMyNews, deleteNews } from '@/api/news'
import NewsList from '@/components/news/NewsList.vue'

const router = useRouter()
const userStore = useUserStore()
const loading = ref(false)
const myNewsList = ref([])
const userStats = ref({})

const loadMyNews = async () => {
  loading.value = true
  try {
    const response = await getMyNews()
    if (response.code === 200) {
      myNewsList.value = response.data.list || []
      userStats.value = response.data.stats || {}
    }
  } catch (error) {
    console.error('加载我的新闻失败:', error)
  } finally {
    loading.value = false
  }
}

const formatTime = (time) => {
  if (!time) return '未知'
  return new Date(time).toLocaleString()
}

const handleEditNews = (news) => {
  router.push(`/publish/${news.id}`)
}

const handleDeleteNews = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这条新闻吗？', '提示', {
      type: 'warning'
    })
    
    const response = await deleteNews(id)
    if (response.code === 200) {
      ElMessage.success('删除成功')
      loadMyNews() // 重新加载列表
    } else {
      ElMessage.error(response.message || '删除失败')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

onMounted(() => {
  if (!userStore.token) {
    ElMessage.warning('请先登录')
    router.push('/')
    return
  }
  loadMyNews()
})
</script>

<style scoped>
.user-center {
  max-width: 800px;
  margin: 0 auto;
}

.user-header {
  margin-bottom: 24px;
  text-align: center;
}

.user-header h2 {
  color: #333;
  font-size: 24px;
}

.user-info-card,
.user-stats-card,
.recent-news-card {
  margin-bottom: 20px;
}

.card-header {
  font-weight: 600;
  color: #333;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-item {
  display: flex;
  align-items: center;
}

.info-item label {
  font-weight: 500;
  min-width: 80px;
  color: #666;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.stat-item {
  text-align: center;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #409eff;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}
</style>