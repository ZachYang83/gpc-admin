const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,
  devServer: {
    port: 9528,
    host: '0.0.0.0',
    // 后端 gpc-backend 端口 8080，context-path 为 /api，保留 /api 前缀不改写
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      }
    }
  }
})
