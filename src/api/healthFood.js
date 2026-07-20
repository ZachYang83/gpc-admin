import request from '@/utils/request'

/** 保健食品分页查询（关键词 + 产品大类/上市状态 筛选） */
export function getHealthFoodPage(params) {
  return request({ url: '/health-food/page', method: 'get', params })
}

/** 根据主键 id 查询保健食品详情 */
export function getHealthFoodById(id) {
  return request({ url: `/health-food/${id}`, method: 'get' })
}

/** 新增保健食品（product_id 由后端系统生成） */
export function addHealthFood(data) {
  return request({ url: '/health-food', method: 'post', data })
}

/** 修改保健食品（按 id 更新） */
export function updateHealthFood(data) {
  return request({ url: '/health-food', method: 'put', data })
}

/** 根据主键 id 删除保健食品（物理删除） */
export function deleteHealthFood(id) {
  return request({ url: `/health-food/${id}`, method: 'delete' })
}
