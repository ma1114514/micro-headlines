import Request from '@/utils/request'

// 获取新闻列表
export const getNewsList = (params) => {
  return Request.get('/news/list', { params })
}

// 搜索新闻
export const searchNews = (params) => {
  return Request.get('/news/search', { params })
}

// 获取新闻详情
export const getNewsDetail = (id) => {
  return Request.get(`/news/detail/${id}`)
}

// 发布新闻
export const publishNews = (data) => {
  return Request.post('/news/publish', data)
}

// 修改新闻
export const updateNews = (id, data) => {
  return Request.put(`/news/update/${id}`, data)
}

// 删除新闻
export const deleteNews = (id) => {
  return Request.delete(`/news/delete/${id}`)
}