<script setup>
import { ref, computed } from 'vue'

const tab = ref('作品')
const tabs = ['作品', '动态', '页面']
const query = ref('')

const contents = ref([
  { id: 1, title: '光子宇宙 · 品牌重塑', type: '作品', cat: '品牌视觉', status: '已发布', author: '林', date: '2026-12-08', views: 12480 },
  { id: 2, title: '流光数字展厅', type: '作品', cat: '数字体验', status: '已发布', author: '周', date: '2026-11-20', views: 8932 },
  { id: 3, title: '星尘交互影像', type: '作品', cat: '创意内容', status: '草稿', author: '陈', date: '2026-11-12', views: 0 },
  { id: 4, title: '2026 年度创意报告发布', type: '动态', cat: '工坊动态', status: '已发布', author: '苏', date: '2026-12-08', views: 6540 },
  { id: 5, title: '创作者大会圆满落幕', type: '动态', cat: '活动', status: '已发布', author: '苏', date: '2026-11-22', views: 4210 },
  { id: 6, title: '当 AI 成为创意伙伴', type: '动态', cat: '观点', status: '审核中', author: '林', date: '2026-10-02', views: 0 },
  { id: 7, title: '关于工坊 · 页面内容', type: '页面', cat: '固定页面', status: '已发布', author: '陈', date: '2026-09-15', views: 15200 },
  { id: 8, title: '加入我们 · 页面内容', type: '页面', cat: '固定页面', status: '已发布', author: '陈', date: '2026-09-15', views: 9800 }
])

const filtered = computed(() => contents.value.filter(c => {
  const q = query.value.toLowerCase()
  return (tab.value === '作品' ? true : true) && (!q || c.title.toLowerCase().includes(q))
}).filter(c => tab.value === '作品' ? c.type === '作品' : tab.value === '动态' ? c.type === '动态' : c.type === '页面').filter(c => !query.value || c.title.toLowerCase().includes(query.value.toLowerCase())))

function statusClass(s) { return s === '已发布' ? 'pub' : s === '审核中' ? 'review' : 'draft' }
</script>

<template>
  <div class="manage">
    <div class="page-head">
      <div><h1>内容管理</h1><p>统一管理作品、动态与页面内容</p></div>
      <button class="add-btn">+ 新建内容</button>
    </div>

    <div class="card2 table-card">
      <div class="toolbar">
        <div class="tabs">
          <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
        </div>
        <div class="search">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          <input v-model="query" placeholder="搜索内容标题" />
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead><tr><th>内容标题</th><th>分类</th><th>状态</th><th>作者</th><th>日期</th><th>浏览</th><th>操作</th></tr></thead>
          <tbody>
            <tr v-for="c in filtered" :key="c.id">
              <td><div class="title-cell"><span class="thumb"></span>{{ c.title }}</div></td>
              <td class="muted">{{ c.cat }}</td>
              <td><span class="status" :class="statusClass(c.status)">{{ c.status }}</span></td>
              <td class="muted">{{ c.author }}</td>
              <td class="muted">{{ c.date }}</td>
              <td class="muted">{{ c.views.toLocaleString() }}</td>
              <td><button class="op">编辑</button><button class="op danger">删除</button></td>
            </tr>
            <tr v-if="!filtered.length"><td colspan="7" class="empty">暂无内容</td></tr>
          </tbody>
        </table>
      </div>

      <div class="pager"><span>共 {{ filtered.length }} 条内容</span><div><button disabled>‹</button><button class="on">1</button><button>›</button></div></div>
    </div>
  </div>
</template>

<style scoped>
.page-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.page-head h1 { font-size: 24px; font-weight: 700; }
.page-head p { color: var(--c-muted); font-size: 14px; margin-top: 6px; }
.add-btn { padding: 10px 20px; border-radius: 10px; background: linear-gradient(120deg,#ff5f8d,#a57cff); color: #fff; font-size: 13px; font-weight: 600; }
.card2 { background: #131622; border: 1px solid var(--c-line); border-radius: 16px; }
.toolbar { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 16px 24px; border-bottom: 1px solid var(--c-line); flex-wrap: wrap; }
.tabs { display: flex; gap: 4px; }
.tabs button { padding: 8px 18px; font-size: 13px; color: var(--c-muted); border-radius: 8px; }
.tabs button.on { background: rgba(124,77,255,.22); color: #fff; }
.search { display: flex; align-items: center; gap: 10px; background: rgba(255,255,255,.04); border: 1px solid var(--c-line); border-radius: 10px; padding: 0 14px; height: 38px; color: var(--c-muted); }
.search input { background: none; border: none; outline: none; color: #fff; font-size: 13px; width: 180px; }
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th { text-align: left; padding: 14px 20px; color: var(--c-muted); font-weight: 500; font-size: 12px; background: rgba(255,255,255,.02); white-space: nowrap; }
td { padding: 15px 20px; border-top: 1px solid var(--c-line); white-space: nowrap; }
.title-cell { display: flex; align-items: center; gap: 12px; font-weight: 500; }
.thumb { width: 36px; height: 28px; border-radius: 6px; background: linear-gradient(135deg,#ff5f8d,#5b8bff); flex-shrink: 0; }
.muted { color: var(--c-muted); }
.status { font-size: 12px; padding: 4px 10px; border-radius: 6px; }
.status.pub { color: #4ade80; background: rgba(74,222,128,.12); }
.status.review { color: #fbbf24; background: rgba(251,191,36,.12); }
.status.draft { color: var(--c-muted); background: rgba(255,255,255,.06); }
.op { color: var(--c-purple-light); font-size: 13px; margin-right: 12px; }
.op.danger { color: #ff6b8a; }
.empty { text-align: center; color: var(--c-muted); padding: 40px; }
.pager { display: flex; justify-content: space-between; align-items: center; padding: 18px 24px; border-top: 1px solid var(--c-line); font-size: 12px; color: var(--c-muted); }
.pager button { width: 30px; height: 30px; border: 1px solid var(--c-line); border-radius: 8px; margin-left: 6px; color: var(--c-muted); }
.pager button.on { background: var(--c-purple); color: #fff; border-color: transparent; }
@media (max-width: 600px) { .page-head { flex-direction: column; align-items: flex-start; gap: 16px; } }
</style>
