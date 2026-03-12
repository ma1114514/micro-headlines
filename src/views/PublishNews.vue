vue
<template>
  <div class="publish-page">
    <div class="page-header">
      <h2>{{ isEdit ? '编辑新闻' : '发布新闻' }}</h2>
    </div>
    
    <el-card class="form-card">
      <el-form
        :model="form"
        :rules="rules"
        ref="formRef"
        label-width="80px"
      >
        <el-form-item label="标题" prop="title">
          <el-input
            v-model="form.title"
            placeholder="请输入新闻标题"
            maxlength="100"
            show-word-limit
          />
        </el-form-item>
        
        <el-form-item label="分类" prop="category">
          <el-select v-model="form.category" placeholder="请选择分类">
            <el-option
              v-for="category in categories"
              :key="category.value"
              :label="category.label"
              :value="category.value"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="内容" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="10"
            placeholder="请输入新闻内容"
            maxlength="5000"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      
      <div class="form-actions">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleSubmit">
          {{ isEdit ? '更新' : '发布' }}
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { publishNews, updateNews, getNewsDetail } from '@/api/news'

const router = useRouter()
const route = useRoute()
const formRef = ref()
const loading = ref(false)

const isEdit = computed(() => !!route.params.id)

const categories = [
  { label: '新闻', value: 'news' },
  { label: '体育', value: 'sports' },
  { label: '娱乐', value: 'entertainment' },
  { label: '科技', value: 'tech' },
  { label: '其他', value: 'other' }
]

const form = ref({
  title: '',
  category: '',
  content: ''
})

const rules = {
  title: [
    { required: true, message: '请输入标题', trigger: 'blur' },
    { min: 5, max: 100, message: '标题长度在 5 到 100 个字符', trigger: 'blur' }
  ],
  category: [
    { required: true, message: '请选择分类', trigger: 'change' }
  ],
  content: [
    { required: true, message: '请输入内容', trigger: 'blur' },
    { min: 10, message: '内容长度不能少于 10 个字符', trigger: 'blur' }
  ]
}

const loadNewsDetail = async () => {
  if (!isEdit.value) return
  
  try {
    const response = await getNewsDetail(route.params.id)
    if (response.code === 200) {
      form.value = response.data
    }
  } catch (error) {
    ElMessage.error('加载新闻详情失败')
  }
}

const handleCancel = () => {
  router.back()
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
    loading.value = true
    
    let response
    if (isEdit.value) {
      response = await updateNews(route.params.id, form.value)
    } else {
      response = await publishNews(form.value)
    }
    
    if (response.code === 200) {
      ElMessage.success(isEdit.value ? '更新成功' : '发布成功')
      router.push('/')
    } else {
      ElMessage.error(response.message || '操作失败')
    }
  } catch (error) {
    if (error.errors) {
      ElMessage.error('请完善表单信息')
    } else {
      ElMessage.error(error.message || '操作失败')
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadNewsDetail()
})
</script>

<style scoped>
.publish-page {
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 24px;
  text-align: center;
}

.page-header h2 {
  color: #333;
  font-size: 24px;
}

.form-card {
  padding: 24px;
}

.form-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}
</style>