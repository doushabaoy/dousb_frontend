//axios基础的封装
import router from '@/router'
import axios from 'axios'
//创建一个axios的实例
const httpInstance = axios.create({
  baseURL: 'http://localhost:8080/api',
  withCredentials: true,
})

// 添加请求拦截器
httpInstance.interceptors.request.use(
  function (config) {
    // 在发送请求之前做些什么
    return config
  },
  function (error) {
    // 对请求错误做些什么
    return Promise.reject(error)
  },
)

// 添加响应拦截器
httpInstance.interceptors.response.use(
  function (response) {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    if (response?.data?.code === 40002) {
      localStorage.removeItem('currentUser')
      router.push('/user/login')
    }
    return response
  },
  function (error) {
    return Promise.reject(error)
  },
)

export default httpInstance
