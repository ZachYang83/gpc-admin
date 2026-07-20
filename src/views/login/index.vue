<template>
  <div class="login-page">
    <el-card class="login-card">
      <div class="login-title">GPC 后台管理系统</div>
      <el-form ref="form" :model="form" :rules="rules" label-width="0" @submit.native.prevent="handleLogin">
        <el-form-item prop="username">
          <el-input v-model="form.username" prefix-icon="el-icon-user" placeholder="账号（admin）" autocomplete="off" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="form.password" prefix-icon="el-icon-lock" type="password" show-password placeholder="密码（admin123）" autocomplete="off" @keyup.enter.native="handleLogin" />
        </el-form-item>
        <el-button type="primary" :loading="loading" style="width: 100%" @click="handleLogin">登 录</el-button>
      </el-form>
      <div class="login-tip">演示账号：admin / admin123</div>
    </el-card>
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
      this.$refs.form.validate(valid => {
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
            this.$message.error(err.message || '登录失败')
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
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1f2d3d, #324157);
}
.login-card {
  width: 380px;
  padding: 12px 18px 6px;
}
.login-title {
  text-align: center;
  font-size: 22px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 24px;
}
.login-tip {
  margin-top: 14px;
  text-align: center;
  font-size: 12px;
  color: #909399;
}
</style>
