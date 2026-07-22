<template>
  <div class="app-container dashboard">
    <!-- 统计卡片 -->
    <el-row :gutter="16">
      <el-col v-for="(c, i) in cards" :key="c.key" :xs="12" :sm="12" :md="8" :lg="6">
        <div class="stat-card" :style="{ animationDelay: i * 60 + 'ms' }">
          <div class="stat-chip" :style="{ background: c.chipBg, color: c.chipFg }">
            <el-icon :size="22"><component :is="c.icon" /></el-icon>
          </div>
          <div class="stat-meta">
            <div class="stat-label">{{ c.label }}</div>
            <div class="stat-value font-display">{{ stats[c.key] }}</div>
            <div class="stat-foot">{{ c.table }}</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 欢迎横幅 -->
    <div class="welcome-banner">
      <div class="welcome-glow" aria-hidden="true" />
      <div class="welcome-content">
        <div class="welcome-title font-display">欢迎使用 GPC 后台管理系统</div>
        <p>左侧菜单可进行 <b>药品 / 化妆品 / 消毒产品 / 普通食品 / 保健食品 / 医疗器械 / 专家</b> 数据的新增、编辑、删除与查询。</p>
        <p>提示：写入接口未启用后端鉴权，仅供内网 / 演示使用。</p>
      </div>
    </div>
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
        { key: 'drug', label: '药品总数', table: 't_drug', icon: 'FirstAidKit', chipBg: '#eff6ff', chipFg: '#3b82f6' },
        { key: 'cosmetic', label: '化妆品总数', table: 't_cosmetic', icon: 'MagicStick', chipBg: '#ffe4ec', chipFg: '#e11d48' },
        { key: 'disinfection', label: '消毒产品总数', table: 't_disinfection_product', icon: 'Cpu', chipBg: '#fff1dd', chipFg: '#d97706' },
        { key: 'generalFood', label: '普通食品总数', table: 't_general_food', icon: 'Food', chipBg: '#dcfce7', chipFg: '#16a34a' },
        { key: 'healthFood', label: '保健食品总数', table: 't_health_food', icon: 'Apple', chipBg: '#cffafe', chipFg: '#0891b2' },
        { key: 'medicalDevice', label: '医疗器械总数', table: 't_medical_device', icon: 'Suitcase', chipBg: '#ccfbf1', chipFg: '#0d9488' },
        { key: 'expert', label: '专家总数', table: 't_expert_master', icon: 'User', chipBg: '#fce7f3', chipFg: '#db2777' }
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
.dashboard {
  padding: 20px;
}

/* 统计卡片 */
.stat-card {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fff;
  border: 1px solid var(--gpc-card-border);
  border-radius: var(--gpc-radius-card);
  box-shadow: var(--gpc-shadow-sm);
  padding: 18px 18px;
  margin-bottom: 16px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  opacity: 0;
  animation: card-in 0.5s ease forwards;
  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--gpc-shadow-md);
  }
}
@keyframes card-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.stat-chip {
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.stat-meta {
  min-width: 0;
}
.stat-label {
  font-size: 13px;
  color: #64748b;
}
.stat-value {
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.2;
  margin: 2px 0;
}
.stat-foot {
  font-size: 11px;
  color: #94a3b8;
  font-family: 'Sora', monospace;
}

/* 欢迎横幅 */
.welcome-banner {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 60%, #60a5fa 130%);
  border-radius: var(--gpc-radius-card);
  padding: 32px 36px;
  margin-top: 8px;
  color: #fff;
}
.welcome-glow {
  position: absolute;
  top: -60px;
  right: -40px;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(96, 165, 250, 0.6), transparent 70%);
  pointer-events: none;
}
.welcome-content {
  position: relative;
  z-index: 1;
  .welcome-title {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 10px;
  }
  p {
    color: rgba(255, 255, 255, 0.78);
    line-height: 1.9;
    margin: 4px 0;
    font-size: 14px;
  }
}
</style>
