<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { authStore } from '../../store/auth'

const router = useRouter()
const route = useRoute()
const collapsed = ref(false)

const menus = [
  { path: '/admin', title: '首页', icon: '▦', exact: true },
  { path: '/admin/users', title: '成员管理', icon: '◈' },
  { path: '/admin/content', title: '内容管理', icon: '▤' },
  { path: '/admin/system', title: '系统设置', icon: '⚙' }
]

function isActive(m) {
  return m.exact ? route.path === m.path : route.path.startsWith(m.path)
}
function logout() {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="admin" :class="{ collapsed }">
    <!-- 侧边栏 -->
    <aside class="side">
      <div class="logo">
        <img src="/logo.png" alt="TCS" />
        <span v-if="!collapsed">创智工坊 <i>TCS</i></span>
      </div>
      <div class="side-title" v-if="!collapsed">管理后台</div>
      <nav class="side-nav">
        <a
          v-for="m in menus"
          :key="m.path"
          :class="{ active: isActive(m) }"
          href="#"
          @click.prevent="router.push(m.path)"
        >
          <span class="mi">{{ m.icon }}</span>
          <span v-if="!collapsed" class="mt">{{ m.title }}</span>
        </a>
      </nav>
      <div class="side-foot">
        <a href="#" @click.prevent="router.push('/')"><span class="mi">←</span><span v-if="!collapsed" class="mt">返回前台</span></a>
      </div>
    </aside>

    <!-- 主区 -->
    <div class="main">
      <header class="topbar">
        <div class="top-left">
          <button class="collapse-btn" @click="collapsed = !collapsed">☰</button>
          <span class="crumb">后台管理 / <b>{{ route.meta.title }}</b></span>
        </div>
        <div class="top-right">
          <button class="icon" title="通知">🔔<i class="badge"></i></button>
          <button class="icon" title="全屏">⛶</button>
          <div class="user">
            <span class="avatar">{{ (authStore.user?.nickname || 'A').charAt(0) }}</span>
            <div class="user-info">
              <strong>{{ authStore.user?.nickname }}</strong>
              <small>{{ authStore.user?.role }}</small>
            </div>
            <button class="logout" @click="logout">退出</button>
          </div>
        </div>
      </header>

      <div class="content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin { display: flex; min-height: 100vh; background: #0c0e15; }
.side { width: 230px; flex-shrink: 0; background: #10121c; border-right: 1px solid var(--c-line); display: flex; flex-direction: column; position: sticky; top: 0; height: 100vh; transition: width .25s; }
.admin.collapsed .side { width: 68px; }
.logo { height: 68px; display: flex; align-items: center; gap: 10px; padding: 0 20px; border-bottom: 1px solid var(--c-line); font-weight: 700; white-space: nowrap; }
.logo img { width: 30px; height: 30px; }
.logo i { font-style: normal; color: var(--c-purple-light); }
.side-title { font-size: 11px; color: #5f6478; padding: 18px 22px 8px; letter-spacing: 1px; }
.side-nav { flex: 1; padding: 8px 12px; }
.side-nav a, .side-foot a { display: flex; align-items: center; gap: 14px; padding: 12px 12px; border-radius: 10px; color: #9a9fb3; font-size: 14px; margin-bottom: 4px; transition: all .2s; white-space: nowrap; }
.side-nav a:hover, .side-foot a:hover { background: rgba(255,255,255,.04); color: #fff; }
.side-nav a.active { background: linear-gradient(120deg, rgba(124,77,255,.3), rgba(124,77,255,.08)); color: #fff; }
.side-nav a.active .mi { color: var(--c-purple-light); }
.mi { width: 22px; text-align: center; font-size: 16px; flex-shrink: 0; }
.side-foot { padding: 12px; border-top: 1px solid var(--c-line); }
.main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.topbar { height: 68px; flex-shrink: 0; background: #10121c; border-bottom: 1px solid var(--c-line); display: flex; align-items: center; justify-content: space-between; padding: 0 28px; position: sticky; top: 0; z-index: 20; }
.top-left, .top-right { display: flex; align-items: center; gap: 18px; }
.collapse-btn { font-size: 18px; color: var(--c-muted); }
.crumb { font-size: 14px; color: var(--c-muted); }
.crumb b { color: #fff; font-weight: 500; }
.icon { position: relative; font-size: 16px; color: var(--c-muted); }
.badge { position: absolute; top: -2px; right: -2px; width: 6px; height: 6px; border-radius: 50%; background: var(--c-coral); }
.user { display: flex; align-items: center; gap: 10px; padding-left: 18px; border-left: 1px solid var(--c-line); }
.avatar { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(120deg,#ff5f8d,#a57cff); color: #fff; font-weight: 700; }
.user-info { display: flex; flex-direction: column; line-height: 1.3; }
.user-info strong { font-size: 13px; }
.user-info small { font-size: 11px; color: var(--c-muted); }
.logout { font-size: 12px; color: var(--c-muted); padding: 6px 12px; border: 1px solid var(--c-line); border-radius: 8px; }
.logout:hover { color: #fff; border-color: var(--c-purple); }
.content { flex: 1; padding: 28px; }
.fade-enter-active, .fade-leave-active { transition: opacity .2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
@media (max-width: 768px) {
  .side { width: 68px; }
  .side span:not(.mi), .logo span, .side-title { display: none; }
  .user-info { display: none; }
  .content { padding: 18px; }
}
</style>
