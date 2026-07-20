import request from '@/utils/request'

/** 专家分页查询（姓名关键词 + 荣誉 honer 筛选） */
export function getExpertPage(params) {
  return request({ url: '/expert/page', method: 'get', params })
}

/** 根据主键 id 查询专家详情 */
export function getExpertById(id) {
  return request({ url: `/expert/${id}`, method: 'get' })
}

/** 新增专家（专家姓名唯一） */
export function addExpert(data) {
  return request({ url: '/expert', method: 'post', data })
}

/** 修改专家（按 id 更新） */
export function updateExpert(data) {
  return request({ url: '/expert', method: 'put', data })
}

/** 根据主键 id 删除专家（逻辑删除） */
export function deleteExpert(id) {
  return request({ url: `/expert/${id}`, method: 'delete' })
}
