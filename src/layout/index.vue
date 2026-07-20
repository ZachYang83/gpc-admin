<template>
  <el-container class="layout">
    <!-- 侧边栏 -->
    <el-aside width="210px" class="aside">
      <div class="logo">GPC 后台</div>
      <el-menu
        :default-active="activeMenu"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409EFF"
      >
        <template v-for="r in menuRoutes">
          <el-submenu v-if="r.children && r.children.length" :key="r.path" :index="r.path">
            <template slot="title">
              <i :class="r.meta.icon" />
              <span>{{ r.meta.title }}</span>
            </template>
            <el-menu-item
              v-for="c in r.children"
              :key="c.path"
              :index="resolvePath(r.path, c.path)"
              @click="handleMenuClick(r.path, c.path)"
            >
              <i :class="c.meta.icon" />
              <span slot="title">{{ c.meta.title }}</span>
            </el-menu-item>
          </el-submenu>
          <el-menu-item v-else :key="r.path" :index="resolvePath(r.path)" @click="handleMenuItemClick(r.path)">
            <i :class="r.meta.icon" />
            <span slot="title">{{ r.meta.title }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>

    <el-container>
      <!-- 顶栏 -->
      <el-header class="header">
        <div class="header-title">{{ currentTitle }}</div>
        <div class="header-right">
          <span class="user">{{ username }}</span>
          <el-button type="text" @click="handleLogout">退出登录</el-button>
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
    }
  },
  methods: {
    // 拼接绝对路径（以 / 开头），保证 el-menu 的 index 与 $route.path 完全一致，并避免相对路径跳转
    resolvePath(parentPath, childPath) {
      const base = parentPath.startsWith('/') ? parentPath : '/' + parentPath
      return childPath ? (base + '/' + childPath) : base
    },
    handleMenuClick(parentPath, childPath) {
      this.$router.push(this.resolvePath(parentPath, childPath))
    },
    handleMenuItemClick(path) {
      this.$router.push(this.resolvePath(path))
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
  background-color: #304156;
  overflow-x: hidden;
}
.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 2px;
  background: #2b3a4d;
}
.aside ::v-deep .el-menu {
  border-right: none;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-bottom: 1px solid #e6e6e6;
  .header-title {
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
  .header-right {
    display: flex;
    align-items: center;
    gap: 12px;
    .user {
      color: #606266;
    }
  }
}
.main {
  background: #f0f2f5;
  padding: 16px;
}
</style>
