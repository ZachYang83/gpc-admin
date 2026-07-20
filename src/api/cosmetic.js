import request from '@/utils/request'

/** 化妆品分页查询（关键词 + 产品大类/特殊化妆品/上市状态 筛选） */
export function getCosmeticPage(params) {
  return request({ url: '/cosmetic/page', method: 'get', params })
}

/** 根据主键 id 查询化妆品详情 */
export function getCosmeticById(id) {
  return request({ url: `/cosmetic/${id}`, method: 'get' })
}

/** 新增化妆品（product_id 由后端系统生成） */
export function addCosmetic(data) {
  return request({ url: '/cosmetic', method: 'post', data })
}

/** 修改化妆品（按 id 更新） */
export function updateCosmetic(data) {
  return request({ url: '/cosmetic', method: 'put', data })
}

/** 根据主键 id 删除化妆品（物理删除） */
export function deleteCosmetic(id) {
  return request({ url: `/cosmetic/${id}`, method: 'delete' })
}
