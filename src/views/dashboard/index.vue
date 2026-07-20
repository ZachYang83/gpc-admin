<template>
  <div class="app-container">
    <el-row :gutter="16">
      <el-col v-for="c in cards" :key="c.key" :span="6">
        <el-card shadow="hover" class="stat-card" :style="{ background: c.bg }">
          <div class="stat-label">{{ c.label }}</div>
          <div class="stat-value">{{ stats[c.key] }}</div>
          <div class="stat-foot">{{ c.table }}</div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="welcome">
      <div class="welcome-title">欢迎使用 GPC 后台管理系统</div>
      <p>左侧菜单可进行 <b>药品 / 化妆品 / 消毒产品 / 普通食品 / 保健食品 / 医疗器械 / 专家</b> 数据的新增、编辑、删除与查询。</p>
      <p>提示：写入接口未启用后端鉴权，仅供内网/演示使用。</p>
    </el-card>
  </div>
</template>

<script>
import { getDrugPage } from '@/api/drug'
import { getExpertPage } from '@/api/expert'
import { getCosmeticPage } from '@/api/cosmetic'
import { getDisinfectionProductPage } from '@/api/disinfectionProduct'
import { getGeneralFoodPage } from '@/api/generalFood'
import { getHealthFoodPage } from '@/api/healthFood'
import { getMedicalDevicePage } from '@/api/medicalDevice'

export default {
  name: 'Dashboard',
  data() {
    return {
      stats: {
        drug: '—', expert: '—', cosmetic: '—', disinfection: '—',
        generalFood: '—', healthFood: '—', medicalDevice: '—'
      },
      cards: [
        { key: 'drug', label: '药品总数', table: 't_drug', bg: 'linear-gradient(135deg, #409eff, #66b1ff)' },
        { key: 'cosmetic', label: '化妆品总数', table: 't_cosmetic', bg: 'linear-gradient(135deg, #f56c6c, #f89898)' },
        { key: 'disinfection', label: '消毒产品总数', table: 't_disinfection_product', bg: 'linear-gradient(135deg, #e6a23c, #f0b78a)' },
        { key: 'generalFood', label: '普通食品总数', table: 't_general_food', bg: 'linear-gradient(135deg, #67c23a, #95d475)' },
        { key: 'healthFood', label: '保健食品总数', table: 't_health_food', bg: 'linear-gradient(135deg, #13c2c2, #5cdbd3)' },
        { key: 'medicalDevice', label: '医疗器械总数', table: 't_medical_device', bg: 'linear-gradient(135deg, #722ed1, #b37feb)' },
        { key: 'expert', label: '专家总数', table: 't_expert_master', bg: 'linear-gradient(135deg, #eb2f96, #ff85c0)' }
      ]
    }
  },
  mounted() {
    this.loadStats()
  },
  methods: {
    async loadStats() {
      const tasks = [
        { key: 'drug', fn: () => getDrugPage({ pageNum: 1, pageSize: 1 }) },
        { key: 'expert', fn: () => getExpertPage({ pageNum: 1, pageSize: 1 }) },
        { key: 'cosmetic', fn: () => getCosmeticPage({ pageNum: 1, pageSize: 1 }) },
        { key: 'disinfection', fn: () => getDisinfectionProductPage({ pageNum: 1, pageSize: 1 }) },
        { key: 'generalFood', fn: () => getGeneralFoodPage({ pageNum: 1, pageSize: 1 }) },
        { key: 'healthFood', fn: () => getHealthFoodPage({ pageNum: 1, pageSize: 1 }) },
        { key: 'medicalDevice', fn: () => getMedicalDevicePage({ pageNum: 1, pageSize: 1 }) }
      ]
      // 并发拉取各分类总数，失败则保持 '—'
      tasks.forEach(t => {
        t.fn()
          .then(res => { this.stats[t.key] = (res && res.total != null) ? res.total : '—' })
          .catch(() => { this.stats[t.key] = '—' })
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.stat-card {
  text-align: center;
  color: #fff;
  border: none;
  margin-bottom: 16px;
  ::v-deep .el-card__body {
    padding: 22px;
  }
  .stat-label {
    font-size: 14px;
    opacity: 0.9;
  }
  .stat-value {
    font-size: 32px;
    font-weight: 700;
    margin: 8px 0;
  }
  .stat-foot {
    font-size: 12px;
    opacity: 0.8;
  }
}
.welcome {
  margin-top: 16px;
  .welcome-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  p {
    color: #606266;
    line-height: 1.8;
    margin: 4px 0;
  }
}
</style>
