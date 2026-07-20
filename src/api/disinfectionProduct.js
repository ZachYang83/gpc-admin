import request from '@/utils/request'

/** 消毒产品分页查询（关键词 + 产品大类/类别/上市状态 筛选） */
export function getDisinfectionProductPage(params) {
  return request({ url: '/disinfection-product/page', method: 'get', params })
}

/** 根据产品ID（主键）查询消毒产品详情 */
export function getDisinfectionProductByProductId(productId) {
  return request({ url: `/disinfection-product/${productId}`, method: 'get' })
}

/** 新增消毒产品（product_id 自增主键，由数据库生成） */
export function addDisinfectionProduct(data) {
  return request({ url: '/disinfection-product', method: 'post', data })
}

/** 修改消毒产品（按 productId 更新） */
export function updateDisinfectionProduct(data) {
  return request({ url: '/disinfection-product', method: 'put', data })
}

/** 根据产品ID删除消毒产品（物理删除） */
export function deleteDisinfectionProduct(productId) {
  return request({ url: `/disinfection-product/${productId}`, method: 'delete' })
}
