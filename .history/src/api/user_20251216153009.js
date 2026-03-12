import Request from '../utils/request'

// 用户登录
export const userLogin = (data) => {
  return Request.post('/user/login', data)
}

// 用户注册
export const userRegister = (data) => {
  return Request.post('/user/getOne', data)
}

// 获取用户信息
export const getUserInfo = () => {
  return Request.get('/user/info')
}