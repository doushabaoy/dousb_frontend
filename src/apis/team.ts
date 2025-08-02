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
 * 获取队伍列表
 * @param data
 */
export function getTeamListApi(data: { pageNum: number; searchText: string }) {
  return request({
    url: '/team/list',
    method: 'get',
    params: {
      pageNum: data.pageNum,
      searchText: data.searchText,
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
  teamId: number
  teamName: string
  teamDescription: string
  teamMaxNum: number
  teamExpireTime: string
  teamPassword?: string
}) {
  return request({
    url: '/team/update',
    method: 'post',
    data,
  })
}
