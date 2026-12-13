<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authStore } from '../store/auth'

const router = useRouter()
const account = ref('')
const email = ref('')
const password = ref('')
const confirm = ref('')
const agree = ref(false)
const error = ref('')
const loading = ref(false)

function submit() {
  error.value = ''
  if (!account.value.trim()) { error.value = '请输入账号'; return }
  if (account.value.trim().length < 3) { error.value = '账号长度不能少于 3 位'; return }
  if (!/^\S+@\S+\.\S+$/.test(email.value)) { error.value = '请输入有效的邮箱地址'; return }
  if (password.value.length < 6) { error.value = '密码长度不能少于 6 位'; return }
  if (password.value !== confirm.value) { error.value = '两次输入的密码不一致'; return }
  if (!agree.value) { error.value = '请先同意服务条款与隐私政策'; return }
  loading.value = true
  setTimeout(() => {
    authStore.register(account.value.trim())
    loading.value = false
    router.push('/admin')
  }, 700)
}
</script>

<template>
  <div class="auth-page">
    <div class="aurora rg-a1"></div>
    <div class="aurora rg-a2"></div>
    <div class="grid-lines"></div>

    <a href="/" class="back-home" @click.prevent="router.push('/')">← 返回首页</a>

    <div class="auth-wrap">
      <div class="form-side card">
        <h1>创建账号</h1>
        <p class="sub">加入创智工坊，开启你的创意之旅</p>

        <form @submit.prevent="submit">
          <label>账号</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" stroke-linecap="round"/></svg>
            <input v-model="account" type="text" placeholder="至少 3 位字符" autocomplete="username" />
          </div>

          <label>邮箱</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
            <input v-model="email" type="email" placeholder="name@example.com" autocomplete="email" />
          </div>

          <label>密码</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            <input v-model="password" type="password" placeholder="至少 6 位字符" autocomplete="new-password" />
          </div>

          <label>确认密码</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            <input v-model="confirm" type="password" placeholder="再次输入密码" autocomplete="new-password" />
          </div>

          <label class="checkbox"><input v-model="agree" type="checkbox" /> <span>我已阅读并同意 <a href="#" @click.prevent>服务条款</a> 与 <a href="#" @click.prevent>隐私政策</a></span></label>

          <p v-if="error" class="error">{{ error }}</p>

          <button class="btn btn-primary btn-block submit" type="submit" :disabled="loading">
            {{ loading ? '注册中...' : '创建账号' }}
          </button>
        </form>

        <p class="switch">已有账号？<a href="#" @click.prevent="router.push('/login')">立即登录</a></p>
      </div>

      <div class="brand-side">
        <a href="/" @click.prevent="router.push('/')" class="brand">
          <img src="/logo.png" alt="TCS" />
          <span>创智工坊 <i>TCS</i></span>
        </a>
        <h2>和有趣的人，<br /><span class="grad-text">做有意义的事</span></h2>
        <p>加入工坊，让你的创意被看见，让好奇心成为超能力。</p>
        <div class="brand-deco">
          <div class="ring r1"></div><div class="ring r2"></div>
          <span class="deco-star">✧</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-page { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 40px 20px; overflow: hidden; background: radial-gradient(ellipse at 70% 20%, #16173a, #05060b 65%); }
.aurora { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .3; }
.rg-a1 { width: 460px; height: 460px; top: -80px; right: -80px; background: #7c2fa0; }
.rg-a2 { width: 420px; height: 420px; bottom: -100px; left: -60px; background: #1b4a8c; }
.back-home { position: absolute; top: 30px; left: 36px; z-index: 5; font-size: 14px; color: var(--c-muted); }
.back-home:hover { color: #fff; }
.auth-wrap { position: relative; z-index: 3; width: min(100%, 940px); display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
.form-side { padding: 40px 40px; }
.form-side h1 { font-size: 30px; font-weight: 750; }
.form-side .sub { color: var(--c-muted); font-size: 14px; margin: 8px 0 28px; }
form label { display: block; font-size: 13px; margin-bottom: 9px; color: #d5d7e5; }
.input-wrap { display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 16px; border: 1px solid var(--c-line); border-radius: 12px; background: rgba(255,255,255,.03); margin-bottom: 18px; color: var(--c-muted); transition: border-color .2s; }
.input-wrap:focus-within { border-color: var(--c-purple); }
.input-wrap input { flex: 1; background: none; border: none; outline: none; color: #fff; font-size: 14px; }
.input-wrap input::placeholder { color: #5f6478; }
.checkbox { display: flex; align-items: flex-start; gap: 8px; font-size: 12px; color: var(--c-muted); cursor: pointer; line-height: 1.6; margin: 4px 0 22px; }
.checkbox input { accent-color: var(--c-purple); margin-top: 3px; }
.checkbox a { color: var(--c-purple-light); }
.error { color: #ff6b8a; font-size: 13px; margin: -8px 0 16px; }
.submit { height: 50px; font-size: 15px; font-weight: 600; }
.submit:disabled { opacity: .6; cursor: not-allowed; }
.switch { text-align: center; font-size: 14px; color: var(--c-muted); margin-top: 22px; }
.switch a { color: var(--c-purple-light); font-weight: 600; }
.brand-side .brand { display: flex; align-items: center; gap: 12px; font-size: 20px; font-weight: 700; margin-bottom: 50px; }
.brand-side .brand img { width: 44px; height: 44px; }
.brand-side .brand i { font-style: normal; color: var(--c-purple-light); }
.brand-side h2 { font-size: clamp(32px, 4vw, 48px); font-weight: 800; line-height: 1.3; }
.brand-side > p { color: var(--c-muted); margin-top: 20px; font-size: 15px; }
.brand-deco { position: relative; width: 260px; height: 260px; margin-top: 50px; display: grid; place-items: center; }
.ring { position: absolute; border-radius: 50%; border: 1px solid rgba(165,124,255,.3); }
.r1 { width: 240px; height: 240px; border-top-color: var(--c-coral); animation: spin 20s linear infinite; }
.r2 { width: 170px; height: 170px; border-style: dashed; border-color: rgba(255,255,255,.12); animation: spin 28s linear infinite reverse; }
@keyframes spin { to { transform: rotate(360deg); } }
.deco-star { font-size: 54px; background: var(--c-grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
@media (max-width: 820px) {
  .auth-wrap { grid-template-columns: 1fr; gap: 30px; }
  .brand-side { text-align: center; order: -1; }
  .brand-side .brand { justify-content: center; margin-bottom: 24px; }
  .brand-deco { display: none; }
  .form-side { padding: 32px 24px; }
}
</style>
