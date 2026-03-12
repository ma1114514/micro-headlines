<template>
  <div class="search-bar">
    <el-input
      v-model="keyword"
      placeholder="搜索最新新闻"
      @keyup.enter="handleSearch"
      clearable
    >
      <template #append>
        <el-button @click="handleSearch">
          <el-icon><Search /></el-icon>
        </el-button>
      </template>
    </el-input>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'

const router = useRouter()
const keyword = ref('')

const handleSearch = () => {
  if (keyword.value.trim()) {
    router.push(`/search?keyword=${encodeURIComponent(keyword.value)}`)
    keyword.value = '' // 清空搜索框
  }
}
</script>

<style scoped>
.search-bar {
  width: 100%;
}
</style>