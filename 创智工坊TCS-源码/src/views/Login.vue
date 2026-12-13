<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { authStore } from '../store/auth'

const router = useRouter()
const route = useRoute()

const account = ref('')
const password = ref('')
const remember = ref(true)
const showPwd = ref(false)
const error = ref('')
const loading = ref(false)

function submit() {
  error.value = ''
  if (!account.value.trim()) { error.value = '请输入账号'; return }
  if (!password.value) { error.value = '请输入密码'; return }
  if (password.value.length < 6) { error.value = '密码长度不能少于 6 位'; return }
  loading.value = true
  setTimeout(() => {
    authStore.login(account.value.trim(), password.value)
    loading.value = false
    const redirect = route.query.redirect || '/admin'
    router.push(redirect)
  }, 700)
}
</script>

<template>
  <div class="auth-page">
    <div class="aurora lg-a1"></div>
    <div class="aurora lg-a2"></div>
    <div class="grid-lines"></div>

    <a href="/" class="back-home" @click.prevent="router.push('/')">← 返回首页</a>

    <div class="auth-wrap">
      <!-- 品牌侧 -->
      <div class="brand-side">
        <a href="/" @click.prevent="router.push('/')" class="brand">
          <img src="/logo.png" alt="TCS" />
          <span>创智工坊 <i>TCS</i></span>
        </a>
        <h2>启程，<span class="grad-text">光子宇宙</span></h2>
        <p>登录工坊后台，管理成员、内容与创意世界。</p>
        <div class="brand-deco">
          <div class="ring r1"></div><div class="ring r2"></div>
          <span class="deco-star">✦</span>
        </div>
      </div>

      <!-- 表单侧 -->
      <div class="form-side card">
        <h1>欢迎回来</h1>
        <p class="sub">登录你的工坊账号，继续探索</p>

        <form @submit.prevent="submit">
          <label>账号</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" stroke-linecap="round"/></svg>
            <input v-model="account" type="text" placeholder="请输入账号（试试 admin）" autocomplete="username" />
          </div>

          <label>密码</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            <input v-model="password" :type="showPwd ? 'text' : 'password'" placeholder="请输入密码（至少 6 位）" autocomplete="current-password" />
            <button type="button" class="eye" @click="showPwd = !showPwd">{{ showPwd ? '隐藏' : '显示' }}</button>
          </div>

          <div class="form-row">
            <label class="checkbox"><input v-model="remember" type="checkbox" /> <span>记住我</span></label>
            <a href="#" @click.prevent>忘记密码？</a>
          </div>

          <p v-if="error" class="error">{{ error }}</p>

          <button class="btn btn-primary btn-block submit" type="submit" :disabled="loading">
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </form>

        <p class="switch">还没有账号？<a href="#" @click.prevent="router.push('/register')">立即注册</a></p>
        <p class="hint">演示提示：任意账号 + 6 位以上密码即可登录</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-page { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 40px 20px; overflow: hidden; background: radial-gradient(ellipse at 30% 20%, #16173a, #05060b 65%); }
.aurora { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .3; }
.lg-a1 { width: 460px; height: 460px; top: -80px; left: -80px; background: #7c2fa0; }
.lg-a2 { width: 420px; height: 420px; bottom: -100px; right: -60px; background: #1b4a8c; }
.back-home { position: absolute; top: 30px; left: 36px; z-index: 5; font-size: 14px; color: var(--c-muted); }
.back-home:hover { color: #fff; }
.auth-wrap { position: relative; z-index: 3; width: min(100%, 940px); display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
.brand-side .brand { display: flex; align-items: center; gap: 12px; font-size: 20px; font-weight: 700; margin-bottom: 50px; }
.brand-side .brand img { width: 44px; height: 44px; }
.brand-side .brand i { font-style: normal; color: var(--c-purple-light); }
.brand-side h2 { font-size: clamp(34px, 4vw, 50px); font-weight: 800; line-height: 1.25; letter-spacing: -1px; }
.brand-side > p { color: var(--c-muted); margin-top: 20px; font-size: 15px; }
.brand-deco { position: relative; width: 260px; height: 260px; margin-top: 50px; display: grid; place-items: center; }
.ring { position: absolute; border-radius: 50%; border: 1px solid rgba(165,124,255,.3); }
.r1 { width: 240px; height: 240px; border-top-color: var(--c-coral); animation: spin 20s linear infinite; }
.r2 { width: 170px; height: 170px; border-style: dashed; border-color: rgba(255,255,255,.12); animation: spin 28s linear infinite reverse; }
@keyframes spin { to { transform: rotate(360deg); } }
.deco-star { font-size: 54px; background: var(--c-grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
.form-side { padding: 44px 40px; }
.form-side h1 { font-size: 30px; font-weight: 750; }
.form-side .sub { color: var(--c-muted); font-size: 14px; margin: 8px 0 32px; }
form label { display: block; font-size: 13px; margin-bottom: 9px; color: #d5d7e5; }
.input-wrap { display: flex; align-items: center; gap: 12px; height: 50px; padding: 0 16px; border: 1px solid var(--c-line); border-radius: 12px; background: rgba(255,255,255,.03); margin-bottom: 22px; color: var(--c-muted); transition: border-color .2s; }
.input-wrap:focus-within { border-color: var(--c-purple); }
.input-wrap input { flex: 1; background: none; border: none; outline: none; color: #fff; font-size: 14px; }
.input-wrap input::placeholder { color: #5f6478; }
.eye { font-size: 12px; color: var(--c-purple-light); }
.form-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 26px; }
.checkbox { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--c-muted); cursor: pointer; }
.checkbox input { accent-color: var(--c-purple); }
.form-row a { font-size: 13px; color: var(--c-purple-light); }
.error { color: #ff6b8a; font-size: 13px; margin: -10px 0 18px; }
.submit { height: 50px; font-size: 15px; font-weight: 600; }
.submit:disabled { opacity: .6; cursor: not-allowed; }
.switch { text-align: center; font-size: 14px; color: var(--c-muted); margin-top: 24px; }
.switch a { color: var(--c-purple-light); font-weight: 600; }
.hint { text-align: center; font-size: 12px; color: #5f6478; margin-top: 18px; }
@media (max-width: 820px) {
  .auth-wrap { grid-template-columns: 1fr; gap: 30px; }
  .brand-side { text-align: center; }
  .brand-side .brand { justify-content: center; margin-bottom: 24px; }
  .brand-deco { display: none; }
  .form-side { padding: 32px 24px; }
}
</style>
