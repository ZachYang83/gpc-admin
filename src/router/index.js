import Vue from 'vue'
import VueRouter from 'vue-router'
import { getToken } from '@/utils/request'

Vue.use(VueRouter)

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    component: () => import('@/layout/index.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首页', icon: 'el-icon-s-home' }
      },
      {
        path: 'product-management',
        name: 'ProductManagement',
        component: () => import('@/views/product-management/index.vue'),
        meta: { title: '产品管理', icon: 'el-icon-goods' },
        children: [
          {
            path: 'drug',
            name: 'Drug',
            component: () => import('@/views/drug/index.vue'),
            meta: { title: '药品管理', icon: 'el-icon-first-aid-kit' }
          },
          {
            path: 'cosmetic',
            name: 'Cosmetic',
            component: () => import('@/views/cosmetic/index.vue'),
            meta: { title: '化妆品管理', icon: 'el-icon-magic-stick' }
          },
          {
            path: 'disinfection-product',
            name: 'DisinfectionProduct',
            component: () => import('@/views/disinfection-product/index.vue'),
            meta: { title: '消毒产品管理', icon: 'el-icon-cpu' }
          },
          {
            path: 'general-food',
            name: 'GeneralFood',
            component: () => import('@/views/general-food/index.vue'),
            meta: { title: '普通食品管理', icon: 'el-icon-food' }
          },
          {
            path: 'health-food',
            name: 'HealthFood',
            component: () => import('@/views/health-food/index.vue'),
            meta: { title: '保健食品管理', icon: 'el-icon-apple' }
          },
          {
            path: 'medical-device',
            name: 'MedicalDevice',
            component: () => import('@/views/medical-device/index.vue'),
            meta: { title: '医疗器械管理', icon: 'el-icon-s-cooperation' }
          }
        ]
      },
      {
        path: 'expert',
        name: 'Expert',
        component: () => import('@/views/expert/index.vue'),
        meta: { title: '专家管理', icon: 'el-icon-user' }
      }
    ]
  },
  { path: '*', redirect: '/' }
]

const router = new VueRouter({
  routes
})

// 全局前置守卫：未登录（无 token）一律跳登录页
router.beforeEach((to, from, next) => {
  document.title = to.meta && to.meta.title ? `${to.meta.title} - GPC 后台` : 'GPC 后台管理系统'
  const token = getToken()
  if (to.path === '/login') {
    next()
  } else if (!token) {
    next('/login')
  } else {
    next()
  }
})

export default router
