<script setup>
import { ref, computed } from 'vue'

const query = ref('')
const roleFilter = ref('全部')
const users = ref([
  { id: 1, name: '林 · 创意总监', account: 'director.lin', email: 'lin@tcs-workshop.cn', role: '管理员', status: '正常', date: '2024-03-12' },
  { id: 2, name: '陈 · 设计负责人', account: 'design.chen', email: 'chen@tcs-workshop.cn', role: '编辑', status: '正常', date: '2024-05-08' },
  { id: 3, name: '周 · 技术负责人', account: 'tech.zhou', email: 'zhou@tcs-workshop.cn', role: '编辑', status: '正常', date: '2024-06-20' },
  { id: 4, name: '苏 · 策略伙伴', account: 'strategy.su', email: 'su@tcs-workshop.cn', role: '编辑', status: '正常', date: '2025-01-15' },
  { id: 5, name: '张小明', account: 'xiaoming', email: 'xm@example.com', role: '成员', status: '正常', date: '2026-11-02' },
  { id: 6, name: '李设计', account: 'lidesign', email: 'li@example.com', role: '成员', status: '停用', date: '2026-09-28' },
  { id: 7, name: '王创作', account: 'wangcc', email: 'wang@example.com', role: '成员', status: '正常', date: '2026-08-14' }
])

const filtered = computed(() => users.value.filter(u => {
  const q = query.value.toLowerCase()
  const matchQ = !q || u.name.toLowerCase().includes(q) || u.account.includes(q) || u.email.includes(q)
  const matchR = roleFilter.value === '全部' || u.role === roleFilter.value
  return matchQ && matchR
}))

function toggleStatus(u) { u.status = u.status === '正常' ? '停用' : '正常' }
function remove(u) { users.value = users.value.filter(x => x.id !== u.id) }
</script>

<template>
  <div class="manage">
    <div class="page-head">
      <div><h1>成员管理</h1><p>管理工坊成员、角色与访问权限</p></div>
      <button class="add-btn">+ 新增成员</button>
    </div>

    <div class="card2 table-card">
      <div class="toolbar">
        <div class="search">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          <input v-model="query" placeholder="搜索姓名、账号或邮箱" />
        </div>
        <select v-model="roleFilter">
          <option>全部</option><option>管理员</option><option>编辑</option><option>成员</option>
        </select>
        <span class="count">共 {{ filtered.length }} 位成员</span>
      </div>

      <div class="table-wrap">
        <table>
          <thead><tr><th>成员</th><th>账号</th><th>邮箱</th><th>角色</th><th>状态</th><th>加入日期</th><th>操作</th></tr></thead>
          <tbody>
            <tr v-for="u in filtered" :key="u.id">
              <td><div class="member"><span class="av">{{ u.name.charAt(0) }}</span>{{ u.name }}</div></td>
              <td class="mono">{{ u.account }}</td>
              <td class="muted">{{ u.email }}</td>
              <td><span class="role" :class="u.role">{{ u.role }}</span></td>
              <td><span class="status" :class="{ off: u.status !== '正常' }"><i></i>{{ u.status }}</span></td>
              <td class="muted">{{ u.date }}</td>
              <td>
                <button class="op" @click="toggleStatus(u)">{{ u.status === '正常' ? '停用' : '启用' }}</button>
                <button class="op danger" @click="remove(u)">删除</button>
              </td>
            </tr>
            <tr v-if="!filtered.length"><td colspan="7" class="empty">暂无匹配的成员</td></tr>
          </tbody>
        </table>
      </div>

      <div class="pager">
        <span>显示 1 - {{ filtered.length }} 条，共 {{ filtered.length }} 条</span>
        <div><button disabled>‹</button><button class="on">1</button><button>›</button></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.page-head h1 { font-size: 24px; font-weight: 700; }
.page-head p { color: var(--c-muted); font-size: 14px; margin-top: 6px; }
.add-btn { padding: 10px 20px; border-radius: 10px; background: linear-gradient(120deg,#ff5f8d,#a57cff); color: #fff; font-size: 13px; font-weight: 600; }
.card2 { background: #131622; border: 1px solid var(--c-line); border-radius: 16px; }
.toolbar { display: flex; align-items: center; gap: 14px; padding: 20px 24px; border-bottom: 1px solid var(--c-line); flex-wrap: wrap; }
.search { display: flex; align-items: center; gap: 10px; background: rgba(255,255,255,.04); border: 1px solid var(--c-line); border-radius: 10px; padding: 0 14px; height: 38px; color: var(--c-muted); }
.search input { background: none; border: none; outline: none; color: #fff; font-size: 13px; width: 220px; }
select { height: 38px; background: rgba(255,255,255,.04); border: 1px solid var(--c-line); border-radius: 10px; color: #fff; padding: 0 14px; font-size: 13px; outline: none; }
select option { background: #1a1d2a; }
.count { margin-left: auto; color: var(--c-muted); font-size: 13px; }
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th { text-align: left; padding: 14px 20px; color: var(--c-muted); font-weight: 500; font-size: 12px; background: rgba(255,255,255,.02); white-space: nowrap; }
td { padding: 16px 20px; border-top: 1px solid var(--c-line); white-space: nowrap; }
.member { display: flex; align-items: center; gap: 10px; font-weight: 500; }
.av { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(120deg,#7c4dff,#33d6ff); font-size: 12px; }
.mono { font-family: ui-monospace, monospace; color: #b9bdcf; }
.muted { color: var(--c-muted); }
.role { font-size: 12px; padding: 4px 10px; border-radius: 6px; background: rgba(255,255,255,.06); }
.role.管理员 { color: #ff5f8d; background: rgba(255,95,141,.14); }
.role.编辑 { color: #a57cff; background: rgba(165,124,255,.14); }
.status { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; }
.status i { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; }
.status.off i { background: #ff6b8a; }
.op { color: var(--c-purple-light); font-size: 13px; margin-right: 12px; }
.op.danger { color: #ff6b8a; }
.empty { text-align: center; color: var(--c-muted); padding: 40px; }
.pager { display: flex; justify-content: space-between; align-items: center; padding: 18px 24px; border-top: 1px solid var(--c-line); font-size: 12px; color: var(--c-muted); }
.pager button { width: 30px; height: 30px; border: 1px solid var(--c-line); border-radius: 8px; margin-left: 6px; color: var(--c-muted); }
.pager button.on { background: var(--c-purple); color: #fff; border-color: transparent; }
.pager button:disabled { opacity: .4; }
@media (max-width: 600px) { .page-head { flex-direction: column; align-items: flex-start; gap: 16px; } }
</style>
