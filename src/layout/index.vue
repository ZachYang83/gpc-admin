<template>
  <el-container class="layout">
    <!-- 侧边栏 -->
    <el-aside class="aside" width="220px">
      <div class="logo">
        <span class="logo-mark">◆</span>
        <span class="logo-text font-display">GPC 后台</span>
      </div>
      <el-menu :default-active="activeMenu" :unique-opened="true" router class="aside-menu">
        <template v-for="r in menuRoutes" :key="r.path">
          <el-sub-menu v-if="r.children && r.children.length" :index="resolvePath(r.path)">
            <template #title>
              <el-icon><component :is="r.meta.icon" /></el-icon>
              <span>{{ r.meta.title }}</span>
            </template>
            <el-menu-item v-for="c in r.children" :key="c.path" :index="resolvePath(r.path, c.path)">
              <el-icon><component :is="c.meta.icon" /></el-icon>
              <span>{{ c.meta.title }}</span>
            </el-menu-item>
          </el-sub-menu>
          <el-menu-item v-else :index="resolvePath(r.path)">
            <el-icon><component :is="r.meta.icon" /></el-icon>
            <span>{{ r.meta.title }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>

    <el-container>
      <!-- 顶栏 -->
      <el-header class="header">
        <div class="header-title font-display">{{ currentTitle }}</div>
        <div class="header-right">
          <div class="user-chip">
            <div class="avatar">{{ avatarLetter }}</div>
            <span class="user">{{ username }}</span>
          </div>
          <el-button text @click="handleLogout">
            <el-icon><SwitchButton /></el-icon>
            <span style="margin-left: 4px">退出登录</span>
          </el-button>
        </div>
      </el-header>

      <!-- 内容区 -->
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
export default {
  name: 'Layout',
  data() {
    return {
      username: localStorage.getItem('gpcz_admin_user') || '管理员'
    }
  },
  computed: {
    menuRoutes() {
      // 取根路由 / 的 children 作为侧边栏菜单
      const root = this.$router.options.routes.find(r => r.path === '/')
      return root ? root.children.filter(c => c.meta) : []
    },
    activeMenu() {
      return this.$route.path
    },
    currentTitle() {
      return this.$route.meta && this.$route.meta.title ? this.$route.meta.title : ''
    },
    avatarLetter() {
      const name = this.username || '管'
      return name.charAt(0).toUpperCase()
    }
  },
  methods: {
    // 拼接绝对路径（以 / 开头），与 $route.path 完全一致
    resolvePath(parentPath, childPath) {
      const base = parentPath.startsWith('/') ? parentPath : '/' + parentPath
      return childPath ? base + '/' + childPath : base
    },
    handleLogout() {
      this.$confirm('确认退出登录吗？', '提示', { type: 'warning' })
        .then(() => {
          localStorage.removeItem('gpcz_admin_token')
          localStorage.removeItem('gpcz_admin_user')
          this.$router.push('/login')
        })
        .catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.layout {
  height: 100%;
}
.aside {
  background: linear-gradient(180deg, var(--gpc-sidebar-from), var(--gpc-sidebar-to));
  overflow-x: hidden;
  overflow-y: auto;
}
.logo {
  height: 60px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 20px;
  color: #fff;
  background: rgba(0, 0, 0, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  .logo-mark {
    color: #93c5fd;
    font-size: 18px;
  }
  .logo-text {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 1px;
  }
}
.aside-menu {
  padding: 10px 8px;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-bottom: 1px solid var(--gpc-card-border);
  padding: 0 24px;
  height: 60px;
  .header-title {
    font-size: 18px;
    font-weight: 600;
    color: #0f172a;
  }
  .header-right {
    display: flex;
    align-items: center;
    gap: 12px;
    .user-chip {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 12px 4px 4px;
      background: #f1f5f9;
      border-radius: 999px;
      .avatar {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: linear-gradient(135deg, #3b82f6, #60a5fa);
        color: #fff;
        font-size: 13px;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .user {
        color: #475569;
        font-size: 13px;
      }
    }
  }
}
.main {
  background: var(--gpc-bg);
  padding: 0;
  overflow: auto;
}
</style>
