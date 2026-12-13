<script setup>
import { ref, computed } from 'vue'

const categories = ['全部', '品牌视觉', '数字体验', '创意内容', '前沿探索']
const active = ref('全部')

const works = [
  { title: '光子宇宙 · 品牌重塑', cat: '品牌视觉', year: '2026', color: 'linear-gradient(135deg,#ff5f8d,#a57cff)' },
  { title: '流光数字展厅', cat: '数字体验', year: '2025', color: 'linear-gradient(135deg,#33d6ff,#5b8bff)' },
  { title: '星尘交互影像', cat: '创意内容', year: '2025', color: 'linear-gradient(135deg,#a57cff,#ff5f8d)' },
  { title: '无界空间装置', cat: '前沿探索', year: '2024', color: 'linear-gradient(135deg,#5b8bff,#33d6ff)' },
  { title: '明日城市视觉系统', cat: '品牌视觉', year: '2024', color: 'linear-gradient(135deg,#ff9a5f,#ff5f8d)' },
  { title: '声之形交互网页', cat: '数字体验', year: '2024', color: 'linear-gradient(135deg,#7c4dff,#33d6ff)' },
  { title: '山海经·数字绘本', cat: '创意内容', year: '2023', color: 'linear-gradient(135deg,#33d6ff,#a57cff)' },
  { title: 'AI 共创实验', cat: '前沿探索', year: '2023', color: 'linear-gradient(135deg,#ff5f8d,#5b8bff)' },
  { title: '极光品牌视觉', cat: '品牌视觉', year: '2023', color: 'linear-gradient(135deg,#5b8bff,#a57cff)' }
]

const filtered = computed(() => active.value === '全部' ? works : works.filter(w => w.cat === active.value))
</script>

<template>
  <main class="page world">
    <section class="sub-hero">
      <div class="aurora w-a1"></div>
      <div class="aurora w-a2"></div>
      <div class="container sh-inner">
        <span class="eyebrow">Our world</span>
        <h1 class="h1">工坊<span class="grad-text">世界</span></h1>
        <p class="lead">这里收藏着我们的探索与作品。每一个项目，都是一次通往新世界的启程。</p>
      </div>
    </section>

    <section class="section-sm gallery">
      <div class="container">
        <div class="filters">
          <button
            v-for="c in categories"
            :key="c"
            :class="{ active: active === c }"
            @click="active = c"
          >{{ c }}</button>
        </div>
        <transition-group name="grid" tag="div" class="gallery-grid">
          <article v-for="w in filtered" :key="w.title" class="g-card">
            <div class="g-cover" :style="{ background: w.color }">
              <div class="g-shape"></div>
              <span class="g-year">{{ w.year }}</span>
              <div class="g-info">
                <span class="g-cat">{{ w.cat }}</span>
                <h3>{{ w.title }}</h3>
              </div>
            </div>
          </article>
        </transition-group>
      </div>
    </section>

    <section class="world-cta">
      <div class="container world-cta-inner">
        <div>
          <span class="eyebrow">Stay curious</span>
          <h2 class="h2">更多精彩，<span class="grad-text">正在发生</span></h2>
        </div>
        <p class="lead">关注工坊动态，第一时间看到我们的最新作品与思考。</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.sub-hero { position: relative; padding: 200px 0 120px; overflow: hidden; background: radial-gradient(ellipse at 60% 0%, #16183a, #06070f 65%); }
.aurora { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .3; }
.w-a1 { width: 420px; height: 420px; top: -50px; left: 15%; background: #7c2fa0; }
.w-a2 { width: 360px; height: 360px; bottom: 0; right: 12%; background: #1b6a9c; }
.sh-inner { position: relative; z-index: 2; }
.h1 { font-size: clamp(48px, 8vw, 88px); font-weight: 800; letter-spacing: -2px; }
.sub-hero .lead { margin-top: 24px; }
.filters { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 44px; }
.filters button { padding: 9px 20px; border-radius: 24px; border: 1px solid var(--c-line); color: var(--c-muted); font-size: 14px; transition: all .2s; }
.filters button:hover { color: #fff; border-color: var(--c-purple); }
.filters button.active { background: var(--c-grad); color: #fff; border-color: transparent; }
.gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.g-card { border-radius: 16px; overflow: hidden; }
.g-cover { position: relative; aspect-ratio: 4/3; overflow: hidden; }
.g-shape { position: absolute; width: 55%; height: 55%; border: 20px solid rgba(255,255,255,.15); border-radius: 50%; top: 50%; left: 50%; transform: translate(-50%,-50%); transition: transform .5s; }
.g-card:hover .g-shape { transform: translate(-50%,-50%) scale(1.15) rotate(45deg); }
.g-year { position: absolute; top: 20px; right: 22px; font-size: 13px; opacity: .8; }
.g-info { position: absolute; left: 0; right: 0; bottom: 0; padding: 24px; background: linear-gradient(transparent, rgba(0,0,0,.65)); }
.g-cat { font-size: 12px; opacity: .85; }
.g-info h3 { font-size: 20px; margin-top: 4px; }
.grid-enter-active, .grid-leave-active { transition: all .35s; }
.grid-enter-from, .grid-leave-to { opacity: 0; transform: scale(.9); }
.grid-move { transition: transform .35s; }
.world-cta { padding: 90px 0; background: var(--c-bg-soft); }
.world-cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 40px; flex-wrap: wrap; }
.world-cta .lead { max-width: 380px; }
@media (max-width: 900px) { .gallery-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .gallery-grid { grid-template-columns: 1fr; } }
</style>
