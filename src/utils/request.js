import axios from 'axios'
import { ElMessage as message } from 'element-plus'
import router from '@/router'

const TOKEN_KEY = 'gpcz_admin_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  return localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken() {
  return localStorage.removeItem(TOKEN_KEY)
}

// 全局 axios 实例：baseURL 经 vite server.proxy 转发到后端 8080
const service = axios.create({
  baseURL: '/api',
  timeout: 15000
})

// 请求拦截器：带上登录态
service.interceptors.request.use(
  config => {
    const token = getToken()
    if (token) {
      config.headers['X-Token'] = token
    }
    return config
  },
  error => Promise.reject(error)
)

// 响应拦截器：统一按后端 Result<T> = { code, msg, data } 解包
service.interceptors.response.use(
  response => {
    const res = response.data
    if (res && res.code === 200) {
      return res.data // 成功 → 直接返回业务数据 T
    }
    // 业务失败
    message.error((res && (res.msg || res.message)) || '请求失败')
    // 未登录/登录过期：清理本地态并跳登录页
    if (res && res.code === 401) {
      removeToken()
      router.push('/login')
    }
    return Promise.reject(new Error((res && (res.msg || res.message)) || 'Error'))
  },
  error => {
    message.error(error.message || '网络异常，请稍后重试')
    return Promise.reject(error)
  }
)

export default service
