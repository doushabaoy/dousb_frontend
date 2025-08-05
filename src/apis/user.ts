import qs from 'qs'
import request from '../plugins/axios'

/**
 * 用户登录
 * @param userAccount
 * @param userPassword
 */
export function userLoginApi(userAccount: string, userPassword: string) {
  return request({
    url: '/user/login',
    method: 'post',
    data: {
      userAccount,
      userPassword,
    },
  })
}

/**
 * 获取用户信息
 */
export function getUserInfoApi() {
  return request({
    url: '/user/current',
    method: 'get',
  })
}

/**
 * 主页推荐用户
 * @returns 推荐用户
 */
export function recommendUserApi(pageNum: number, pageSize: number) {
  return request({
    url: '/user/recommend',
    method: 'get',
    params: {
      pageSize,
      pageNum,
    },
  })
}

/**
 * 根据标签搜索用户
 * @param tags
 */
export function searchUsersByTagsApi(tags: string[]) {
  return request({
    url: '/user/search/tags',
    method: 'get',
    params: {
      tagNameList: tags,
    },
    paramsSerializer: (params) => {
      // 使用 arrayFormat: 'repeat' 生成 tagNameList=男&tagNameList=女 格式
      return qs.stringify(params, { arrayFormat: 'repeat' })
    },
  })
}

/**
 * 根据标签匹配用户
 */
export function matchUsersByTagsApi(num: number) {
  return request({
    url: '/user/match',
    method: 'get',
    params: {
      num,
    },
  })
}

/**
 * 更新用户信息
 */
export function updateUserApi(data: any) {
  return request({
    url: '/user/update',
    method: 'post',
    data,
  })
}

/**
 * 退出登录
 */
export function logoutApi() {
  return request({
    url: '/user/logout',
    method: 'post',
  })
}
