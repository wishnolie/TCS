<script setup>
import { ref } from 'vue'
import { authStore } from '../../store/auth'

const saved = ref(false)
const settings = ref({
  siteName: '创智工坊 TCS',
  slogan: '启程，光子宇宙',
  contact: 'hello@tcs-workshop.cn',
  icp: '沪ICP备2026000000号',
  theme: 'dark',
  allowRegister: true,
  notify: true
})
function save() {
  saved.value = true
  setTimeout(() => { saved.value = false }, 2000)
}
</script>

<template>
  <div class="sys">
    <div class="page-head"><div><h1>系统设置</h1><p>配置工坊站点的基础信息与运营选项</p></div></div>

    <div class="settings-grid">
      <div class="card2 panel">
        <h3>基础信息</h3>
        <div class="field"><label>站点名称</label><input v-model="settings.siteName" /></div>
        <div class="field"><label>站点标语</label><input v-model="settings.slogan" /></div>
        <div class="field"><label>联系邮箱</label><input v-model="settings.contact" /></div>
        <div class="field"><label>ICP 备案号</label><input v-model="settings.icp" /></div>
        <button class="save" @click="save">{{ saved ? '✓ 已保存' : '保存更改' }}</button>
      </div>

      <div class="card2 panel">
        <h3>运营选项</h3>
        <div class="opt-row">
          <div><strong>开放注册</strong><p>允许访客自行注册工坊账号</p></div>
          <button class="switch" :class="{ on: settings.allowRegister }" @click="settings.allowRegister = !settings.allowRegister"><span></span></button>
        </div>
        <div class="opt-row">
          <div><strong>消息通知</strong><p>有新动态时向成员推送通知</p></div>
          <button class="switch" :class="{ on: settings.notify }" @click="settings.notify = !settings.notify"><span></span></button>
        </div>
        <div class="field"><label>默认主题</label>
          <select v-model="settings.theme"><option value="dark">深色</option><option value="light">浅色</option></select>
        </div>
      </div>

      <div class="card2 panel account">
        <h3>当前账号</h3>
        <div class="acct">
          <span class="av">{{ (authStore.user?.nickname || 'A').charAt(0) }}</span>
          <div><strong>{{ authStore.user?.nickname }}</strong><p>账号：{{ authStore.user?.account }} · {{ authStore.user?.role }}</p></div>
        </div>
        <button class="outline">修改密码</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-head { margin-bottom: 24px; }
.page-head h1 { font-size: 24px; font-weight: 700; }
.page-head p { color: var(--c-muted); font-size: 14px; margin-top: 6px; }
.settings-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 18px; align-items: start; }
.card2 { background: #131622; border: 1px solid var(--c-line); border-radius: 16px; }
.panel { padding: 26px; }
.panel h3 { font-size: 16px; margin-bottom: 22px; }
.field { margin-bottom: 18px; }
.field label { display: block; font-size: 13px; color: var(--c-muted); margin-bottom: 8px; }
.field input, .field select { width: 100%; height: 42px; padding: 0 14px; background: rgba(255,255,255,.04); border: 1px solid var(--c-line); border-radius: 10px; color: #fff; font-size: 14px; outline: none; }
.field input:focus, .field select:focus { border-color: var(--c-purple); }
.field select option { background: #1a1d2a; }
.save { padding: 10px 24px; border-radius: 10px; background: linear-gradient(120deg,#ff5f8d,#a57cff); color: #fff; font-size: 13px; font-weight: 600; margin-top: 6px; }
.opt-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid var(--c-line); margin-bottom: 8px; }
.opt-row strong { font-size: 14px; font-weight: 500; }
.opt-row p { font-size: 12px; color: var(--c-muted); margin-top: 4px; }
.switch { width: 44px; height: 24px; border-radius: 20px; background: #33374a; position: relative; transition: background .2s; flex-shrink: 0; }
.switch span { position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: left .2s; }
.switch.on { background: var(--c-purple); }
.switch.on span { left: 23px; }
.account { grid-column: 1 / -1; }
.acct { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
.av { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(120deg,#ff5f8d,#a57cff); font-size: 20px; font-weight: 700; }
.acct strong { font-size: 15px; }
.acct p { font-size: 13px; color: var(--c-muted); }
.outline { padding: 9px 18px; border: 1px solid var(--c-line); border-radius: 10px; font-size: 13px; color: #fff; }
.outline:hover { border-color: var(--c-purple); }
@media (max-width: 900px) { .settings-grid { grid-template-columns: 1fr; } }
</style>
