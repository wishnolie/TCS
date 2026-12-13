<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

const values = [
  { n: '01', t: '好奇心驱动', d: '永远像第一次那样提问，像最后一次那样打磨。' },
  { n: '02', t: '跨界融合', d: '设计与技术并肩，让创意拥有落地的力量。' },
  { n: '03', t: '真诚协作', d: '最好的作品，来自一群彼此信任的人。' },
  { n: '04', t: '长期主义', d: '不追逐转瞬的潮流，只创造经得起时间的东西。' }
]

const timeline = [
  { y: '2014', t: '工坊诞生', d: '三位设计师在一间车库里，种下创智工坊的第一颗种子。' },
  { y: '2018', t: '团队成型', d: '集结设计、技术与策略伙伴，建立起完整的创意能力矩阵。' },
  { y: '2022', t: '走向世界', d: '作品登上国际舞台，与全球品牌展开深度合作。' },
  { y: '2026', t: '光子宇宙', d: '以全新的品牌语言，开启下一个十年的探索旅程。' }
]

const team = [
  { name: '林 · 创意总监', role: 'Creative Director', color: 'linear-gradient(135deg,#ff5f8d,#a57cff)' },
  { name: '陈 · 设计负责人', role: 'Design Lead', color: 'linear-gradient(135deg,#a57cff,#5b8bff)' },
  { name: '周 · 技术负责人', role: 'Tech Lead', color: 'linear-gradient(135deg,#33d6ff,#5b8bff)' },
  { name: '苏 · 策略伙伴', role: 'Strategy Partner', color: 'linear-gradient(135deg,#ff5f8d,#ff9a5f)' }
]
</script>

<template>
  <main class="page about">
    <!-- HERO -->
    <section class="sub-hero">
      <div class="aurora ah1"></div>
      <div class="aurora ah2"></div>
      <div class="container sh-inner">
        <span class="eyebrow">About us</span>
        <h1 class="h1">关于<span class="grad-text">工坊</span></h1>
        <p class="lead">创智工坊（TCS）是一间以创意为内核、以科技为引擎的独立创意工作室。我们相信，好的创意能让世界变得更有趣一点。</p>
      </div>
    </section>

    <!-- 故事 -->
    <section class="section-sm story">
      <div class="container story-grid">
        <div>
          <span class="eyebrow">Our story</span>
          <h2 class="h2">从一间车库，<br />到<span class="grad-text">光子宇宙</span></h2>
        </div>
        <div class="story-text">
          <p>十二年前，我们从一个简单的问题出发：如果设计不只是美化，而是解决问题、传递情感、连接人与人，它还能走多远？</p>
          <p>今天的创智工坊，聚集了设计师、工程师、策略思考者与故事讲述者。我们为品牌构建视觉语言，为产品打磨数字体验，也为大胆的想法提供生长的土壤。</p>
          <p>不变的是那份初心——保持好奇，保持真诚，把每一个项目都当作一次探索未知的机会。</p>
        </div>
      </div>
    </section>

    <!-- 价值观 -->
    <section class="section-sm values">
      <div class="container">
        <span class="eyebrow">What we believe</span>
        <h2 class="h2" style="margin-bottom:48px">我们的<span class="grad-text">信条</span></h2>
        <div class="val-grid">
          <div v-for="v in values" :key="v.n" class="val-card card">
            <span class="val-n grad-text">{{ v.n }}</span>
            <h3 class="h3">{{ v.t }}</h3>
            <p>{{ v.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 历程 -->
    <section class="section-sm timeline-sec">
      <div class="container">
        <span class="eyebrow">Our journey</span>
        <h2 class="h2" style="margin-bottom:56px">走过的<span class="grad-text">路</span></h2>
        <div class="timeline">
          <div v-for="item in timeline" :key="item.y" class="tl-item">
            <span class="tl-dot"></span>
            <span class="tl-year grad-text">{{ item.y }}</span>
            <h3>{{ item.t }}</h3>
            <p>{{ item.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 团队 -->
    <section class="section-sm team-sec">
      <div class="container">
        <span class="eyebrow">Meet the team</span>
        <h2 class="h2" style="margin-bottom:48px">遇见<span class="grad-text">创造者</span></h2>
        <div class="team-grid">
          <div v-for="m in team" :key="m.name" class="team-card">
            <div class="team-avatar" :style="{ background: m.color }"><span>✦</span></div>
            <h4>{{ m.name }}</h4>
            <p>{{ m.role }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="about-cta">
      <div class="container">
        <h2 class="h2">想和我们一起<span class="grad-text">创造</span>？</h2>
        <button class="btn btn-primary" @click="router.push('/join')">加入我们 →</button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.sub-hero { position: relative; padding: 200px 0 120px; overflow: hidden; background: radial-gradient(ellipse at 50% 0%, #121535, #06070f 65%); }
.aurora { position: absolute; border-radius: 50%; filter: blur(80px); opacity: .3; }
.ah1 { width: 400px; height: 400px; top: 0; right: 10%; background: #7c2fa0; }
.ah2 { width: 350px; height: 350px; bottom: 0; left: 8%; background: #1b4a8c; }
.sh-inner { position: relative; z-index: 2; }
.h1 { font-size: clamp(48px, 8vw, 88px); font-weight: 800; letter-spacing: -2px; line-height: 1.1; }
.sub-hero .lead { margin-top: 24px; font-size: 18px; }
.story-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 60px; }
.story-text p { color: #b9bdcf; font-size: 16px; line-height: 2; margin-bottom: 20px; }
.values { background: var(--c-bg-soft); }
.val-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.val-card { padding: 32px 26px; }
.val-n { font-size: 40px; font-weight: 800; display: block; margin-bottom: 16px; }
.val-card h3 { margin-bottom: 12px; }
.val-card p { color: var(--c-muted); font-size: 14px; line-height: 1.8; }
.timeline { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; }
.timeline::before { content: ''; position: absolute; top: 7px; left: 0; right: 0; height: 1px; background: var(--c-line); }
.tl-item { position: relative; padding-top: 32px; }
.tl-dot { position: absolute; top: 2px; left: 0; width: 11px; height: 11px; border-radius: 50%; background: var(--c-purple); box-shadow: 0 0 0 5px rgba(124,77,255,.18); }
.tl-year { font-size: 32px; font-weight: 800; display: block; margin-bottom: 10px; }
.tl-item h3 { margin-bottom: 8px; }
.tl-item p { color: var(--c-muted); font-size: 14px; line-height: 1.7; }
.team-sec { background: var(--c-bg-soft); }
.team-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.team-card { text-align: center; }
.team-avatar { width: 100%; aspect-ratio: 1; border-radius: 20px; display: grid; place-items: center; margin-bottom: 18px; }
.team-avatar span { font-size: 56px; color: rgba(255,255,255,.85); }
.team-card h4 { font-size: 16px; }
.team-card p { color: var(--c-muted); font-size: 13px; }
.about-cta { padding: 90px 0; text-align: center; background: linear-gradient(120deg, rgba(124,77,255,.15), rgba(255,95,141,.1)); }
.about-cta .btn { margin-top: 28px; }
@media (max-width: 900px) {
  .story-grid, .val-grid, .team-grid, .timeline { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .story-grid, .val-grid, .team-grid, .timeline { grid-template-columns: 1fr; }
  .timeline::before { display: none; }
}
</style>
