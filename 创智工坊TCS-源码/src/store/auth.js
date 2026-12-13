import { reactive } from 'vue'

const STORAGE_KEY = 'tcs_auth'

export const authStore = reactive({
  user: null,
  token: null,

  init() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const data = JSON.parse(raw)
        this.user = data.user || null
        this.token = data.token || null
      }
    } catch (e) {
      console.warn('读取登录状态失败', e)
    }
  },

  get isLogged() {
    return !!this.token
  },

  login(account, password) {
    const user = {
      id: 1,
      account,
      nickname: account === 'admin' ? '工坊管理员' : account,
      role: account === 'admin' ? '超级管理员' : '普通成员',
      avatar: ''
    }
    this.user = user
    this.token = 'tcs-mock-token-' + Date.now()
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token: this.token }))
    return true
  },

  register(account) {
    return this.login(account)
  },

  logout() {
    this.user = null
    this.token = null
    localStorage.removeItem(STORAGE_KEY)
  }
})
