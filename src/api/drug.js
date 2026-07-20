import request from '@/utils/request'

/** 药品分页查询（关键词 + 上市状态/医保类别/国家基药/产品大类 多条件筛选） */
export function getDrugPage(params) {
  return request({ url: '/drug/page', method: 'get', params })
}

/** 根据 product_id 查询药品详情 */
export function getDrugByProductId(productId) {
  return request({ url: `/drug/${productId}`, method: 'get' })
}

/** 新增药品（product_id 由后端系统生成） */
export function addDrug(data) {
  return request({ url: '/drug', method: 'post', data })
}

/** 修改药品（按 id 更新） */
export function updateDrug(data) {
  return request({ url: '/drug', method: 'put', data })
}

/** 根据主键 id 删除药品（物理删除） */
export function deleteDrug(id) {
  return request({ url: `/drug/${id}`, method: 'delete' })
}
