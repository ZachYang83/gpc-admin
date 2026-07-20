import request from '@/utils/request'

/** 医疗器械分页查询（关键词 + 产品大类/管理类别/医保类别/上市状态 筛选） */
export function getMedicalDevicePage(params) {
  return request({ url: '/medical-device/page', method: 'get', params })
}

/** 根据主键 id 查询医疗器械详情 */
export function getMedicalDeviceById(id) {
  return request({ url: `/medical-device/${id}`, method: 'get' })
}

/** 新增医疗器械（product_id 由后端系统生成） */
export function addMedicalDevice(data) {
  return request({ url: '/medical-device', method: 'post', data })
}

/** 修改医疗器械（按 id 更新） */
export function updateMedicalDevice(data) {
  return request({ url: '/medical-device', method: 'put', data })
}

/** 根据主键 id 删除医疗器械（物理删除） */
export function deleteMedicalDevice(id) {
  return request({ url: `/medical-device/${id}`, method: 'delete' })
}
