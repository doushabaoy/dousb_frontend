import request from '../plugins/axios'

/**
 * 创建队伍
 * @param data
 */
export function addTeamApi(data: any) {
  return request({
    url: '/team/add',
    method: 'post',
    data,
  })
}

/**
 * 查询单个队伍
 */
export function getTeamByIdApi(id: number) {
  return request({
    url: '/team/get',
    method: 'get',
    params: {
      id,
    },
  })
}

/**
 * 获取队伍列表
 * @param data
 */
export function getTeamListApi(data: { pageNum: number; searchText: string; status: number }) {
  return request({
    url: '/team/list',
    method: 'get',
    params: {
      pageNum: data.pageNum,
      searchText: data.searchText,
      status: data.status,
    },
  })
}

/**
 * 加入队伍
 */
export function joinTeamApi(data: { teamId: number; password?: string }) {
  return request({
    url: '/team/join',
    method: 'post',
    data,
  })
}

/**
 * 更新队伍
 */
export function updateTeamApi(data: {
  id: number
  name?: string
  description?: string
  expireTime?: string
  userId?: number
  status?: number
  password?: string
}) {
  return request({
    url: '/team/update',
    method: 'post',
    data,
  })
}

/**
 * 登录用户加入的队伍
 */
export function getJoinTeamListApi(data: { pageNum: number; searchText: string }) {
  return request({
    url: '/team/list/my/join',
    method: 'get',
    params: {
      pageNum: data.pageNum,
      searchText: data.searchText,
    },
  })
}

/**
 * 登录用户创建的队伍
 */
export function getCreateTeamListApi(data: { pageNum: number; searchText: string }) {
  return request({
    url: '/team/list/my/create',
    method: 'get',
    params: {
      pageNum: data.pageNum,
      searchText: data.searchText,
    },
  })
}

/**
 * 退出队伍
 */
export function quitTeamApi(teamId: number) {
  return request({
    url: '/team/quit',
    method: 'post',
    params: {
      teamId,
    },
  })
}

/**
 * 解散队伍
 */
export function deleteTeamApi(id: number) {
  return request({
    url: '/team/delete',
    method: 'post',
    params: {
      id,
    },
  })
}
