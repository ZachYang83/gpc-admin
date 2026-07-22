<template>
  <div class="login-page">
    <!-- 左：品牌面板 -->
    <div class="brand-panel">
      <div class="brand-bg" aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 480 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="g1" cx="20%" cy="15%" r="60%">
              <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.55" />
              <stop offset="100%" stop-color="#60a5fa" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="g2" cx="85%" cy="80%" r="55%">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.35" />
              <stop offset="100%" stop-color="#22d3ee" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="800" fill="transparent" />
          <circle cx="96" cy="120" r="180" fill="url(#g1)" />
          <circle cx="408" cy="640" r="200" fill="url(#g2)" />
          <g stroke="rgba(255,255,255,0.08)" stroke-width="1">
            <line x1="0" y1="200" x2="480" y2="200" />
            <line x1="0" y1="400" x2="480" y2="400" />
            <line x1="0" y1="600" x2="480" y2="600" />
            <line x1="160" y1="0" x2="160" y2="800" />
            <line x1="320" y1="0" x2="320" y2="800" />
          </g>
        </svg>
      </div>
      <div class="brand-content">
        <div class="brand-mark">◆</div>
        <div class="brand-name font-display">GPC 后台</div>
        <div class="brand-title font-display">药品 · 专家数据<br />统一管理平台</div>
        <p class="brand-desc">覆盖药品、化妆品、消毒产品、食品、医疗器械与专家的全品类数据治理，让每一次录入都准确、可追溯。</p>
        <div class="brand-foot">
          <span class="dot" /> 内网演示环境 · 写入接口未启用鉴权
        </div>
      </div>
    </div>

    <!-- 右：登录表单 -->
    <div class="form-panel">
      <div class="login-box">
        <div class="login-title font-display">欢迎回来</div>
        <div class="login-sub">登录以继续管理后台</div>
        <el-form ref="formRef" :model="form" :rules="rules" label-width="0" @submit.prevent="handleLogin">
          <el-form-item prop="username">
            <el-input v-model="form.username" size="large" placeholder="账号（admin）" autocomplete="off">
              <template #prefix><el-icon><User /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              size="large"
              type="password"
              show-password
              placeholder="密码（admin123）"
              autocomplete="off"
              @keyup.enter="handleLogin"
            >
              <template #prefix><el-icon><Lock /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-button type="primary" size="large" :loading="loading" class="submit-btn" @click="handleLogin">
            登 录
          </el-button>
        </el-form>
        <div class="login-tip">演示账号：admin / admin123</div>
      </div>
    </div>
  </div>
</template>

<script>
import { login } from '@/api/auth'
import { setToken } from '@/utils/request'

export default {
  name: 'Login',
  data() {
    return {
      loading: false,
      form: { username: 'admin', password: 'admin123' },
      rules: {
        username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
      }
    }
  },
  methods: {
    handleLogin() {
      this.$refs.formRef.validate(valid => {
        if (!valid) return
        this.loading = true
        login(this.form)
          .then(res => {
            setToken(res.token)
            localStorage.setItem('gpcz_admin_user', res.username)
            this.$message.success('登录成功')
            this.$router.push('/')
          })
          .catch(err => {
            if (err && err.message) this.$message.error(err.message)
          })
          .finally(() => {
            this.loading = false
          })
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  height: 100%;
  display: flex;
  background: var(--gpc-bg);
}

/* 左侧品牌面板 */
.brand-panel {
  position: relative;
  flex: 1.1;
  min-width: 0;
  background: linear-gradient(160deg, #2563eb 0%, #3b82f6 55%, #60a5fa 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
}
.brand-bg {
  position: absolute;
  inset: 0;
  svg {
    display: block;
  }
}
.brand-content {
  position: relative;
  z-index: 1;
  padding: 64px;
  color: #fff;
  max-width: 520px;
}
.brand-mark {
  font-size: 30px;
  color: #93c5fd;
  margin-bottom: 18px;
}
.brand-name {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 2px;
  color: #bfdbfe;
  margin-bottom: 28px;
}
.brand-title {
  font-size: 40px;
  font-weight: 700;
  line-height: 1.25;
  margin-bottom: 22px;
}
.brand-desc {
  font-size: 15px;
  line-height: 1.9;
  color: rgba(255, 255, 255, 0.72);
  margin: 0 0 40px;
}
.brand-foot {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  padding: 8px 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #34d399;
    box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.2);
  }
}

/* 右侧表单 */
.form-panel {
  flex: 1;
  min-width: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}
.login-box {
  width: 100%;
  max-width: 360px;
}
.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #0f172a;
}
.login-sub {
  margin: 6px 0 32px;
  color: #64748b;
}
.submit-btn {
  width: 100%;
  height: 44px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 4px;
}
.login-tip {
  margin-top: 20px;
  text-align: center;
  font-size: 12px;
  color: #94a3b8;
}

@media (max-width: 860px) {
  .brand-panel {
    display: none;
  }
  .form-panel {
    min-width: 0;
  }
}
</style>
