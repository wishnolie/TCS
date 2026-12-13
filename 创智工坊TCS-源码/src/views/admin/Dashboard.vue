<script setup>
import { authStore } from '../../store/auth'

const stats = [
  { label: '总访问量', value: '128,430', delta: '+12.5%', up: true, icon: '◉', color: '#a57cff' },
  { label: '工坊成员', value: '1,284', delta: '+8.2%', up: true, icon: '◈', color: '#5b8bff' },
  { label: '作品数量', value: '326', delta: '+24', up: true, icon: '◇', color: '#33d6ff' },
  { label: '待审核', value: '12', delta: '-3', up: false, icon: '▤', color: '#ff5f8d' }
]

const bars = [42, 58, 35, 72, 55, 88, 64, 96, 78, 90, 68, 84]
const months = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']

const activities = [
  { who: '林 · 创意总监', what: '发布了新作品「光子宇宙 · 品牌重塑」', time: '10 分钟前' },
  { who: '陈 · 设计负责人', what: '更新了工坊世界作品分类', time: '1 小时前' },
  { who: '周 · 技术负责人', what: '完成了数字展厅的性能优化', time: '3 小时前' },
  { who: '苏 · 策略伙伴', what: '提交了 2026 年度创意报告', time: '昨天' },
  { who: '新成员', what: '张小明 加入了工坊', time: '昨天' }
]

const todos = [
  { text: '审核「星尘计划」投稿作品', done: false },
  { text: '更新首页精选作品', done: false },
  { text: '回复创作者大会合作邮件', done: true },
  { text: '整理月度数据报告', done: true }
]
</script>

<template>
  <div class="dash">
    <div class="page-head">
      <div>
        <h1>欢迎回来，{{ authStore.user?.nickname }} 👋</h1>
        <p>这是工坊今天的运营概览，祝你有美好的一天。</p>
      </div>
      <button class="date-btn">📅 2026年12月13日</button>
    </div>

    <!-- 数据卡片 -->
    <div class="stat-grid">
      <div v-for="s in stats" :key="s.label" class="stat-card card2">
        <div class="stat-top">
          <span class="stat-icon" :style="{ background: s.color + '22', color: s.color }">{{ s.icon }}</span>
          <span class="stat-delta" :class="{ up: s.up, down: !s.up }">{{ s.delta }}</span>
        </div>
        <strong class="stat-value">{{ s.value }}</strong>
        <span class="stat-label">{{ s.label }}</span>
      </div>
    </div>

    <div class="panel-grid">
      <!-- 柱状图 -->
      <div class="panel card2 chart-panel">
        <div class="panel-head"><h3>年度访问趋势</h3><span>2026</span></div>
        <div class="chart">
          <div class="bar-col" v-for="(b, i) in bars" :key="i">
            <div class="bar-track">
              <div class="bar" :style="{ height: b + '%', animationDelay: i * 0.05 + 's' }"></div>
            </div>
            <span>{{ months[i] }}</span>
          </div>
        </div>
      </div>

      <!-- 待办 -->
      <div class="panel card2 todo-panel">
        <div class="panel-head"><h3>待办事项</h3><span>{{ todos.filter(t => !t.done).length }} 项待处理</span></div>
        <div class="todos">
          <label v-for="t in todos" :key="t.text" class="todo" :class="{ done: t.done }">
            <input type="checkbox" :checked="t.done" @change="t.done = !t.done" />
            <span>{{ t.text }}</span>
          </label>
        </div>
      </div>
    </div>

    <div class="panel card2 activity-panel">
      <div class="panel-head"><h3>最新动态</h3><a href="#">查看全部 →</a></div>
      <div class="timeline">
        <div v-for="a in activities" :key="a.what" class="act">
          <span class="act-dot"></span>
          <div class="act-body"><p><b>{{ a.who }}</b> {{ a.what }}</p><span>{{ a.time }}</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; flex-wrap: wrap; gap: 16px; }
.page-head h1 { font-size: 24px; font-weight: 700; }
.page-head p { color: var(--c-muted); font-size: 14px; margin-top: 6px; }
.date-btn { font-size: 13px; color: var(--c-muted); padding: 9px 16px; border: 1px solid var(--c-line); border-radius: 10px; }
.card2 { background: #131622; border: 1px solid var(--c-line); border-radius: 16px; }
.stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-bottom: 22px; }
.stat-card { padding: 24px; }
.stat-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 18px; }
.stat-icon { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; font-size: 20px; }
.stat-delta { font-size: 12px; padding: 4px 10px; border-radius: 20px; }
.stat-delta.up { color: #4ade80; background: rgba(74,222,128,.12); }
.stat-delta.down { color: #ff6b8a; background: rgba(255,107,138,.12); }
.stat-value { display: block; font-size: 32px; font-weight: 750; line-height: 1; }
.stat-label { color: var(--c-muted); font-size: 13px; margin-top: 8px; display: block; }
.panel-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 18px; margin-bottom: 18px; }
.panel { padding: 24px; }
.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.panel-head h3 { font-size: 16px; font-weight: 650; }
.panel-head span, .panel-head a { font-size: 12px; color: var(--c-muted); }
.panel-head a { color: var(--c-purple-light); }
.chart { height: 240px; display: flex; align-items: flex-end; gap: 10px; }
.bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 10px; height: 100%; }
.bar-track { flex: 1; width: 100%; display: flex; align-items: flex-end; }
.bar { width: 100%; border-radius: 6px 6px 0 0; background: linear-gradient(180deg, #a57cff, #5b8bff); opacity: .85; animation: grow 1s ease both; transform-origin: bottom; }
.bar-col:nth-child(even) .bar { background: linear-gradient(180deg, #ff5f8d, #a57cff); }
@keyframes grow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.bar-col span { font-size: 11px; color: var(--c-muted); }
.todos { display: flex; flex-direction: column; gap: 4px; }
.todo { display: flex; align-items: center; gap: 12px; padding: 12px 10px; border-radius: 10px; font-size: 14px; cursor: pointer; transition: background .2s; }
.todo:hover { background: rgba(255,255,255,.03); }
.todo input { accent-color: var(--c-purple); width: 16px; height: 16px; }
.todo.done span { color: var(--c-muted); text-decoration: line-through; }
.activity-panel .timeline { display: flex; flex-direction: column; }
.act { display: flex; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--c-line); position: relative; }
.act:last-child { border-bottom: none; }
.act-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--c-purple); margin-top: 6px; flex-shrink: 0; box-shadow: 0 0 0 4px rgba(124,77,255,.15); }
.act-body p { font-size: 14px; }
.act-body b { font-weight: 600; }
.act-body span { font-size: 12px; color: var(--c-muted); }
@media (max-width: 1100px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } .panel-grid { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .stat-grid { grid-template-columns: 1fr; } }
</style>
