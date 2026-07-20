/**
 * 模拟登录（前端 mock，不调用后端）。
 * 约定账号：admin / admin123。
 * 真实鉴权待后端接入 Spring Security 后替换。
 */
const MOCK_USER = { username: 'admin', password: 'admin123', name: '管理员' }

export function login({ username, password }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === MOCK_USER.username && password === MOCK_USER.password) {
        resolve({
          token: 'mock-token-' + Date.now(),
          username: MOCK_USER.username,
          name: MOCK_USER.name
        })
      } else {
        reject(new Error('用户名或密码错误'))
      }
    }, 200)
  })
}

export function getUserInfo() {
  const username = localStorage.getItem('gpcz_admin_user') || 'admin'
  return Promise.resolve({ username, name: '管理员' })
}

export function logout() {
  return Promise.resolve()
}
