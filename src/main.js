import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import './styles/index.scss'

// 日期选择器面板中文（Element Plus 内部依赖 dayjs）
dayjs.locale('zh-cn')

const app = createApp(App)

app.use(router)
app.use(ElementPlus, { size: 'default' })

// 全局注册所有图标，模板中可直接 <el-icon><Search/></el-icon>
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 还原原始 Element 用法：视图中 this.$message / this.$confirm 继续可用
app.config.globalProperties.$message = ElMessage
app.config.globalProperties.$confirm = ElMessageBox.confirm

app.mount('#app')
