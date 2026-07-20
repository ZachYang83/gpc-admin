import request from '@/utils/request'

/** 普通食品分页查询（关键词 + 产品大类/上市状态 筛选） */
export function getGeneralFoodPage(params) {
  return request({ url: '/general-food/page', method: 'get', params })
}

/** 根据主键 id 查询普通食品详情 */
export function getGeneralFoodById(id) {
  return request({ url: `/general-food/${id}`, method: 'get' })
}

/** 新增普通食品（product_id 由后端系统生成） */
export function addGeneralFood(data) {
  return request({ url: '/general-food', method: 'post', data })
}

/** 修改普通食品（按 id 更新） */
export function updateGeneralFood(data) {
  return request({ url: '/general-food', method: 'put', data })
}

/** 根据主键 id 删除普通食品（物理删除） */
export function deleteGeneralFood(id) {
  return request({ url: `/general-food/${id}`, method: 'delete' })
}
