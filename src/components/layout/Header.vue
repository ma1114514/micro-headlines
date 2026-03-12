<template>
  <header class="header">
    <div class="header-container">
      <!-- 左侧logo和导航 -->
      <div class="header-left">
        <h1 class="logo">微头条</h1>
        <nav class="nav">
          <a 
            v-for="category in categories" 
            :key="category.value"
            :class="['nav-item', { active: currentCategory === category.value }]"
            @click="handleCategoryClick(category.value)"
          >
            {{ category.label }}
          </a>
        </nav>
      </div>

      <!-- 搜索栏 -->
      <div class="header-center">
        <div class="search-bar">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索最新新闻"
            @keyup.enter="handleSearch"
          >
            <template #append>
              <el-button @click="handleSearch">
                <el-icon><Search /></el-icon>
              </el-button>
            </template>
          </el-input>
        </div>
      </div>

      <!-- 右侧用户操作 -->
      <div class="header-right">
        <template v-if="userStore.token">
          <el-dropdown @command="handleUserCommand">
            <span class="user-dropdown">
              {{ userStore.userInfo?.username || '用户' }}
              <el-icon><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="publish">发布新闻</el-dropdown-item>
                <el-dropdown-item command="userCenter">个人中心</el-dropdown-item>
                <el-dropdown-item command="history">浏览记录</el-dropdown-item>
                <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <template v-else>
          <el-button link @click="showLoginModal = true">登录</el-button>
          <el-button type="primary" @click="showRegisterModal = true">注册</el-button>
        </template>
      </div>
    </div>

    <!-- 登录弹窗 -->
    <LoginModal v-model="showLoginModal" />
    
    <!-- 注册弹窗 -->
    <RegisterModal v-model="showRegisterModal" />
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import { Search, ArrowDown } from '@element-plus/icons-vue'
import LoginModal from '@/components/user/LoginModal.vue'
import RegisterModal from '@/components/user/RegisterModal.vue'

const router = useRouter()
const userStore = useUserStore()

const categories = [
  { label: '新闻', value: 'news' },
  { label: '体育', value: 'sports' },
  { label: '娱乐', value: 'entertainment' },
  { label: '科技', value: 'tech' },
  { label: '其他', value: 'other' }
]

const currentCategory = ref('news')
const searchKeyword = ref('')
const showLoginModal = ref(false)
const showRegisterModal = ref(false)

const handleCategoryClick = (category) => {
  currentCategory.value = category
  router.push(`/category/${category}`)
}

const handleSearch = () => {
  if (searchKeyword.value.trim()) {
    router.push(`/search?keyword=${encodeURIComponent(searchKeyword.value)}`)
  }
}

const handleUserCommand = (command) => {
  switch (command) {
    case 'publish':
      router.push('/publish')
      break
    case 'userCenter':
      router.push('/user-center')
      break
    case 'history':
      router.push('/history')
      break
    case 'logout':
      userStore.logout()
      break
  }
}
</script>

<style scoped>
.header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  height: 60px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 40px;
}

.logo {
  color: #409eff;
  font-size: 24px;
  font-weight: bold;
}

.nav {
  display: flex;
  gap: 20px;
}

.nav-item {
  padding: 8px 16px;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s;
  text-decoration: none;
  color: #333;
}

.nav-item:hover,
.nav-item.active {
  background: #409eff;
  color: white;
}

.header-center {
  flex: 1;
  max-width: 400px;
  margin: 0 40px;
}

.search-bar {
  width: 100%;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.user-dropdown:hover {
  background: #f5f7fa;
}
</style>