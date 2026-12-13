<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { authStore } from '../store/auth'

const route = useRoute()
const router = useRouter()
const menuOpen = ref(false)

const navItems = [
  { label: '首页', path: '/' },
  { label: '关于工坊', path: '/about' },
  { label: '工坊世界', path: '/world' },
  { label: '加入我们', path: '/join' },
  { label: '工坊动态', path: '/news' }
]

watch(() => route.path, () => { menuOpen.value = false })

function go(path) {
  router.push(path)
  menuOpen.value = false
}
</script>

<template>
  <header class="hdr">
    <div class="hdr-inner">
      <a class="brand" href="/" @click.prevent="go('/')">
        <img src="/logo.png" alt="创智工坊 TCS" />
        <span class="brand-txt">创智工坊 <i>TCS</i></span>
      </a>

      <nav class="nav" :class="{ open: menuOpen }">
        <a
          v-for="item in navItems"
          :key="item.path"
          :class="{ active: route.path === item.path }"
          href="#"
          @click.prevent="go(item.path)"
        >{{ item.label }}</a>
      </nav>

      <div class="actions">
        <button class="icon-btn" aria-label="搜索" title="搜索">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" stroke-linecap="round" />
          </svg>
        </button>
        <template v-if="authStore.isLogged">
          <button class="user-entry" @click="go('/admin')">
            <span class="avatar">{{ (authStore.user?.nickname || 'U').charAt(0) }}</span>
            <span class="user-name">{{ authStore.user?.nickname }}</span>
          </button>
        </template>
        <template v-else>
          <button class="text-btn" @click="go('/login')">登录</button>
          <button class="pill-btn" @click="go('/register')">注册</button>
        </template>
        <button class="icon-btn" aria-label="购物袋" title="工坊商店">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M6 8h12l1 12H5L6 8z" stroke-linejoin="round" /><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke-linecap="round" />
          </svg>
        </button>
        <button class="menu-btn" aria-label="菜单" @click="menuOpen = !menuOpen">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
            <path v-if="!menuOpen" d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
            <path v-else d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hdr {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 64px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid #eef0f4;
  z-index: 1000;
  color: #1a1c22;
}
.hdr-inner {
  width: min(calc(100% - 48px), 1320px);
  height: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 40px;
}
.brand { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.brand img { width: 34px; height: 34px; object-fit: contain; }
.brand-txt { font-size: 16px; font-weight: 700; letter-spacing: .5px; white-space: nowrap; }
.brand-txt i { font-style: normal; color: var(--c-purple); }

.nav { display: flex; align-items: center; gap: 30px; flex: 1; }
.nav a {
  position: relative;
  font-size: 14px;
  color: #3d4150;
  padding: 22px 0;
  transition: color .2s;
  white-space: nowrap;
}
.nav a:hover, .nav a.active { color: var(--c-purple); }
.nav a.active::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: 12px;
  height: 2px;
  background: var(--c-purple);
  border-radius: 2px;
}

.actions { display: flex; align-items: center; gap: 14px; flex-shrink: 0; }
.icon-btn {
  width: 34px; height: 34px;
  display: grid; place-items: center;
  border-radius: 50%;
  color: #3d4150;
  transition: background .2s;
}
.icon-btn:hover { background: #f0f0f6; }
.text-btn { font-size: 14px; color: #3d4150; padding: 6px 8px; }
.text-btn:hover { color: var(--c-purple); }
.pill-btn {
  font-size: 13px;
  font-weight: 600;
  color: #fff;
  padding: 8px 18px;
  border-radius: 20px;
  background: linear-gradient(120deg, #ff5f8d, #a57cff);
  transition: opacity .2s, transform .2s;
}
.pill-btn:hover { opacity: .9; transform: translateY(-1px); }
.user-entry { display: flex; align-items: center; gap: 8px; }
.avatar {
  width: 30px; height: 30px; border-radius: 50%;
  display: grid; place-items: center;
  background: linear-gradient(120deg, #ff5f8d, #a57cff);
  color: #fff; font-size: 13px; font-weight: 700;
}
.user-name { font-size: 13px; color: #3d4150; max-width: 90px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.menu-btn { display: none; }

@media (max-width: 980px) {
  .hdr-inner { gap: 16px; width: calc(100% - 32px); }
  .brand-txt { display: none; }
  .nav {
    position: absolute;
    top: 64px; left: 0; right: 0;
    background: #fff;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 10px 20px 20px;
    box-shadow: 0 12px 24px rgba(0,0,0,.1);
    display: none;
  }
  .nav.open { display: flex; }
  .nav a { padding: 14px 8px; border-bottom: 1px solid #f2f2f6; }
  .nav a.active::after { display: none; }
  .user-name, .text-btn { display: none; }
  .menu-btn { display: grid; place-items: center; width: 34px; height: 34px; color: #3d4150; }
}
</style>
