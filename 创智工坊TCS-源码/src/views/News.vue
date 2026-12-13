<script setup>
import { ref, computed } from 'vue'

const cats = ['全部', '工坊动态', '活动', '作品', '观点']
const active = ref('全部')

const articles = [
  { cat: '工坊动态', date: '2026.12.08', title: '创智工坊 2026 年度创意报告正式发布', desc: '回顾这一年的探索与收获，以及我们对创意産業的观察与思考。', color: 'linear-gradient(135deg,#ff5f8d,#a57cff)', featured: true },
  { cat: '活动', date: '2026.11.22', title: '「光子宇宙」创作者大会圆满落幕', desc: '两天、 twelve 场分享、数百位创作者，一起畅想创意的未来。', color: 'linear-gradient(135deg,#33d6ff,#5b8bff)' },
  { cat: '作品', date: '2026.10.15', title: '全新数字展厅「流光」正式上线', desc: '一次关于光、空间与交互的全新实验。', color: 'linear-gradient(135deg,#a57cff,#5b8bff)' },
  { cat: '观点', date: '2026.09.30', title: '当 AI 成为创意伙伴，设计师该何去何从？', desc: '我们不害怕被替代，而是思考如何与新的工具共同创造。', color: 'linear-gradient(135deg,#ff5f8d,#ff9a5f)' },
  { cat: '工坊动态', date: '2026.08.18', title: '创智工坊新办公空间启幕', desc: '更大的空间，更多可能，欢迎来坐坐。', color: 'linear-gradient(135deg,#5b8bff,#33d6ff)' },
  { cat: '作品', date: '2026.07.12', title: '「山海经」数字绘本获奖公告', desc: '感谢每一位参与这个项目的小伙伴。', color: 'linear-gradient(135deg,#7c4dff,#ff5f8d)' },
  { cat: '观点', date: '2026.06.05', title: '好设计，是让人感觉不到的设计', desc: '关于克制、准确与恰到好处的一些思考。', color: 'linear-gradient(135deg,#33d6ff,#a57cff)' },
  { cat: '活动', date: '2026.05.20', title: '工坊开放日回顾', desc: '一个下午，我们和三十位朋友分享了创作的日常。', color: 'linear-gradient(135deg,#ff9a5f,#ff5f8d)' }
]

const filtered = computed(() => active.value === '全部' ? articles : articles.filter(a => a.cat === active.value))
const featured = computed(() => filtered.value.find(a => a.featured))
const rest = computed(() => filtered.value.filter(a => !a.featured))
</script>

<template>
  <main class="page news-page">
    <section class="sub-hero">
      <div class="aurora n-a1"></div>
      <div class="aurora n-a2"></div>
      <div class="container sh-inner">
        <span class="eyebrow">News & insights</span>
        <h1 class="h1">工坊<span class="grad-text">动态</span></h1>
        <p class="lead">最新的作品、活动与思考，都记录在这里。</p>
      </div>
    </section>

    <section class="section-sm content">
      <div class="container">
        <div class="filters">
          <button v-for="c in cats" :key="c" :class="{ active: active === c }" @click="active = c">{{ c }}</button>
        </div>

        <a v-if="featured" href="#" class="featured" @click.prevent>
          <div class="f-cover" :style="{ background: featured.color }">
            <div class="f-shape"></div>
            <span class="f-badge">精选</span>
          </div>
          <div class="f-body">
            <div class="f-meta"><span class="f-tag">{{ featured.cat }}</span><span>{{ featured.date }}</span></div>
            <h2>{{ featured.title }}</h2>
            <p>{{ featured.desc }}</p>
            <span class="f-more">阅读全文 →</span>
          </div>
        </a>

        <div class="article-grid">
          <a v-for="a in rest" :key="a.title" href="#" class="article" @click.prevent>
            <div class="a-cover" :style="{ background: a.color }"><div class="a-shape"></div></div>
            <div class="a-body">
              <div class="a-meta"><span class="a-tag">{{ a.cat }}</span><span>{{ a.date }}</span></div>
              <h3>{{ a.title }}</h3>
              <p>{{ a.desc }}</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.sub-hero { position: relative; padding: 200px 0 120px; overflow: hidden; background: radial-gradient(ellipse at 40% 0%, #16183a, #06070f 65%); }
.aurora { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .3; }
.n-a1 { width: 400px; height: 400px; top: -40px; right: 15%; background: #7c2fa0; }
.n-a2 { width: 320px; height: 320px; bottom: 0; left: 10%; background: #1b6a9c; }
.sh-inner { position: relative; z-index: 2; }
.h1 { font-size: clamp(48px, 8vw, 88px); font-weight: 800; letter-spacing: -2px; }
.sub-hero .lead { margin-top: 24px; }
.filters { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 44px; }
.filters button { padding: 9px 20px; border-radius: 24px; border: 1px solid var(--c-line); color: var(--c-muted); font-size: 14px; transition: all .2s; }
.filters button:hover { color: #fff; border-color: var(--c-purple); }
.filters button.active { background: var(--c-grad); color: #fff; border-color: transparent; }
.featured { display: grid; grid-template-columns: 1.1fr 1fr; background: var(--c-surface); border: 1px solid var(--c-line); border-radius: 18px; overflow: hidden; margin-bottom: 40px; transition: border-color .3s; }
.featured:hover { border-color: rgba(165,124,255,.5); }
.f-cover { position: relative; min-height: 300px; overflow: hidden; }
.f-shape { position: absolute; width: 55%; height: 55%; border: 24px solid rgba(255,255,255,.15); border-radius: 50%; top: 50%; left: 50%; transform: translate(-50%,-50%); transition: transform .6s; }
.featured:hover .f-shape { transform: translate(-50%,-50%) scale(1.12) rotate(40deg); }
.f-badge { position: absolute; top: 20px; left: 20px; font-size: 12px; padding: 5px 14px; border-radius: 20px; background: rgba(0,0,0,.35); }
.f-body { padding: 40px; display: flex; flex-direction: column; justify-content: center; }
.f-meta, .a-meta { display: flex; align-items: center; gap: 14px; font-size: 13px; color: var(--c-muted); }
.f-tag, .a-tag { padding: 4px 12px; border-radius: 20px; background: rgba(124,77,255,.15); color: var(--c-purple-light); font-size: 12px; }
.f-body h2 { font-size: 28px; margin: 18px 0 14px; line-height: 1.4; }
.f-body p, .article p { color: var(--c-muted); font-size: 14px; line-height: 1.8; }
.f-more { margin-top: 24px; color: var(--c-purple-light); font-size: 14px; }
.article-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.article { background: var(--c-surface); border: 1px solid var(--c-line); border-radius: 16px; overflow: hidden; transition: transform .3s, border-color .3s; }
.article:hover { transform: translateY(-6px); border-color: rgba(165,124,255,.5); }
.a-cover { height: 180px; position: relative; overflow: hidden; }
.a-shape { position: absolute; width: 50%; height: 50%; border: 18px solid rgba(255,255,255,.15); border-radius: 50%; top: 50%; left: 50%; transform: translate(-50%,-50%); transition: transform .5s; }
.article:hover .a-shape { transform: translate(-50%,-50%) scale(1.15) rotate(30deg); }
.a-body { padding: 24px; }
.a-body h3 { font-size: 17px; margin: 14px 0 10px; line-height: 1.45; }
@media (max-width: 900px) { .article-grid { grid-template-columns: repeat(2, 1fr); } .featured { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .article-grid { grid-template-columns: 1fr; } .f-body { padding: 28px; } }
</style>
