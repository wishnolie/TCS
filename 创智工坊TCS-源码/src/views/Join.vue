<script setup>
import { ref } from 'vue'

const jobs = [
  { title: '资深视觉设计师', dept: '设计中心', loc: '上海 / 远程', type: '全职', open: true },
  { title: '交互设计师', dept: '数字体验', loc: '上海', type: '全职', open: true },
  { title: '前端开发工程师', dept: '技术中心', loc: '上海 / 远程', type: '全职', open: true },
  { title: '3D / 动效设计师', dept: '创意内容', loc: '上海', type: '全职', open: true },
  { title: '品牌策略伙伴', dept: '策略中心', loc: '上海', type: '全职', open: false },
  { title: '创意实习生', dept: '设计中心', loc: '上海', type: '实习', open: true }
]

const perks = [
  { icon: '◈', t: '弹性工作', d: '结果导向，自由安排你的节奏。' },
  { icon: '✦', t: '创意预算', d: '每年专属预算支持个人成长。' },
  { icon: '◇', t: '开放协作', d: '扁平团队，让每个想法被听见。' },
  { icon: '✧', t: '身心健康', d: '全面保障，工作与生活都重要。' }
]

const expanded = ref(null)
</script>

<template>
  <main class="page join">
    <section class="sub-hero">
      <div class="aurora j-a1"></div>
      <div class="aurora j-a2"></div>
      <div class="container sh-inner">
        <span class="eyebrow">Join us</span>
        <h1 class="h1">加入<span class="grad-text">我们</span></h1>
        <p class="lead">和一群有趣的人，做一件有意义的事。在这里，你的好奇心就是最好的履历。</p>
      </div>
    </section>

    <section class="section-sm perks">
      <div class="container">
        <div class="perk-grid">
          <div v-for="p in perks" :key="p.t" class="perk card">
            <span class="perk-icon grad-text">{{ p.icon }}</span>
            <h3>{{ p.t }}</h3>
            <p>{{ p.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-sm jobs-sec">
      <div class="container">
        <span class="eyebrow">Open positions</span>
        <h2 class="h2" style="margin-bottom:44px">正在招募<span class="grad-text">伙伴</span></h2>
        <div class="job-list">
          <div v-for="job in jobs" :key="job.title" class="job" :class="{ closed: !job.open }">
            <div class="job-row" @click="expanded = expanded === job.title ? null : job.title">
              <div class="job-title">
                <h3>{{ job.title }}</h3>
                <span class="job-dept">{{ job.dept }}</span>
              </div>
              <span class="job-loc">{{ job.loc }}</span>
              <span class="job-type">{{ job.type }}</span>
              <span class="job-status" :class="{ open: job.open }">{{ job.open ? '招聘中' : '已招满' }}</span>
              <span class="job-toggle">{{ expanded === job.title ? '−' : '+' }}</span>
            </div>
            <transition name="slide">
              <div v-if="expanded === job.title" class="job-detail">
                <p>我们正在寻找对 {{ job.dept }} 充满热情的伙伴。你将与跨职能团队协作，参与从概念到落地的完整创作流程。</p>
                <ul>
                  <li>有相关领域 3 年以上经验，作品集是我们最看重的部分</li>
                  <li>良好的审美判断与沟通能力，能把想法清晰地表达出来</li>
                  <li>保持好奇，愿意探索设计与技术的新边界</li>
                </ul>
                <button class="btn btn-primary btn-sm" @click="expanded = null">投递简历 →</button>
              </div>
            </transition>
          </div>
        </div>
        <p class="jobs-note">没有找到合适的岗位？也欢迎把你的作品集发给我们：hello@tcs-workshop.cn</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.sub-hero { position: relative; padding: 200px 0 120px; overflow: hidden; background: radial-gradient(ellipse at 40% 0%, #17143a, #06070f 65%); }
.aurora { position: absolute; border-radius: 50%; filter: blur(85px); opacity: .3; }
.j-a1 { width: 400px; height: 400px; top: 0; right: 12%; background: #7c2fa0; }
.j-a2 { width: 340px; height: 340px; bottom: 0; left: 10%; background: #1b4a8c; }
.sh-inner { position: relative; z-index: 2; }
.h1 { font-size: clamp(48px, 8vw, 88px); font-weight: 800; letter-spacing: -2px; }
.sub-hero .lead { margin-top: 24px; }
.perks { background: var(--c-bg-soft); }
.perk-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.perk { padding: 30px 26px; }
.perk-icon { font-size: 32px; display: block; margin-bottom: 18px; }
.perk h3 { margin-bottom: 10px; font-size: 18px; }
.perk p { color: var(--c-muted); font-size: 14px; line-height: 1.7; }
.job-list { border-top: 1px solid var(--c-line); }
.job { border-bottom: 1px solid var(--c-line); }
.job.closed { opacity: .55; }
.job-row { display: grid; grid-template-columns: 1.6fr 1fr .6fr .6fr 30px; align-items: center; gap: 16px; padding: 24px 12px; cursor: pointer; transition: background .2s; }
.job-row:hover { background: rgba(255,255,255,.03); }
.job-title h3 { font-size: 17px; }
.job-dept { color: var(--c-muted); font-size: 12px; }
.job-loc, .job-type { color: var(--c-muted); font-size: 14px; }
.job-status { font-size: 12px; padding: 4px 12px; border-radius: 20px; background: rgba(255,255,255,.06); color: var(--c-muted); justify-self: start; }
.job-status.open { background: rgba(124,77,255,.16); color: var(--c-purple-light); }
.job-toggle { font-size: 22px; color: var(--c-muted); text-align: right; }
.job-detail { padding: 0 12px 28px; color: #b9bdcf; font-size: 14px; line-height: 1.9; }
.job-detail ul { margin: 12px 0 20px 20px; }
.job-detail li { margin-bottom: 6px; }
.btn-sm { padding: 10px 22px; font-size: 13px; }
.jobs-note { margin-top: 32px; color: var(--c-muted); font-size: 14px; }
.slide-enter-active, .slide-leave-active { transition: all .25s; }
.slide-enter-from, .slide-leave-to { opacity: 0; transform: translateY(-8px); }
@media (max-width: 900px) {
  .perk-grid { grid-template-columns: repeat(2, 1fr); }
  .job-row { grid-template-columns: 1fr auto; }
  .job-loc, .job-type { display: none; }
}
@media (max-width: 600px) { .perk-grid { grid-template-columns: 1fr; } }
</style>
