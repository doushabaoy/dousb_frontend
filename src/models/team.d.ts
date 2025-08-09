export type TeamType = {
  id: number
  name: string
  description: string
  maxNum: number
  expireTime?: Date
  password?: string
  userId: number
  createTime: Date
  updateTime: Date
  status: number
  avatarUrl?: string
  createUser?: UserType
  searchText?: string
  hasJoin: boolean
  hasJoinNum: number
}
