<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const go = (p) => router.push(p)

const capabilities = [
  { icon: '✦', title: '品牌与视觉', desc: '从策略到系统，构建有生命力的品牌语言。', tags: ['品牌设计', '视觉系统', 'IP 形象'] },
  { icon: '◈', title: '数字体验', desc: '让每一次交互都精准、流畅且令人愉悦。', tags: ['网页设计', '产品设计', '动效开发'] },
  { icon: '◇', title: '创意内容', desc: '用故事和技术，创造值得被传播的内容。', tags: ['影像', '3D / CG', '互动装置'] },
  { icon: '✧', title: '前沿探索', desc: '在 AI 与空间的边界，寻找下一种表达。', tags: ['AIGC', '空间计算', '实验项目'] }
]

const works = [
  { title: '光子宇宙 · 品牌发布', type: '品牌视觉 · 2026', color: 'linear-gradient(135deg,#ff5f8d,#7c4dff)' },
  { title: '流光计划 · 数字展厅', type: '数字体验 · 2025', color: 'linear-gradient(135deg,#33d6ff,#5b8bff)' },
  { title: '星尘计划 · 交互影像', type: '创意内容 · 2025', color: 'linear-gradient(135deg,#a57cff,#ff5f8d)' },
  { title: '无界 · 空间装置', type: '前沿探索 · 2024', color: 'linear-gradient(135deg,#5b8bff,#33d6ff)' }
]

const newsPreview = [
  { date: '2026.12.08', tag: '工坊动态', title: '创智工坊 2026 年度创意报告正式发布' },
  { date: '2026.11.22', tag: '活动', title: '「光子宇宙」创作者大会圆满落幕' },
  { date: '2026.10.15', tag: '作品', title: '全新数字展厅「流光」上线' }
]
</script>

<template>
  <main class="home">
    <!-- ============ HERO ============ -->
    <section class="hero">
      <div class="hero-starfield"></div>
      <div class="grid-lines"></div>
      <div class="aurora a1"></div>
      <div class="aurora a2"></div>

      <div class="hero-stage">
        <!-- 光环系统 -->
        <div class="orbit-system">
          <div class="orbit orbit-1"></div>
          <div class="orbit orbit-2"></div>
          <div class="orbit orbit-3"></div>
          <div class="core-glow"></div>
          <div class="core-star">✦</div>
          <div class="spark s1"></div>
          <div class="spark s2"></div>
          <div class="spark s3"></div>

          <button class="play" aria-label="播放宣传片" @click="go('/about')">
            <svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </button>
        </div>
      </div>

      <div class="hero-copy">
        <p class="kicker fade-up">TCS · CREATIVE WORKSHOP</p>
        <h1 class="hero-title fade-up delay-1">启程<span class="comma">，</span><span class="grad-text">光子宇宙</span></h1>
        <p class="hero-sub fade-up delay-2">LIGHTSPEED, ALL ABOARD!</p>
        <div class="hero-cta fade-up delay-3">
          <button class="btn btn-primary" @click="go('/world')">探索工坊世界 <span>→</span></button>
          <button class="btn btn-ghost" @click="go('/join')">加入我们</button>
        </div>
      </div>

      <div class="hero-foot">
        <div class="scroll-dot"><span></span></div>
        <p>向下滚动，探索更多</p>
        <div class="scroll-line"></div>
      </div>
    </section>

    <!-- ============ 能力 ============ -->
    <section class="section capabilities">
      <div class="container">
        <div class="cap-head">
          <div>
            <span class="eyebrow">What we do</span>
            <h2 class="h2">我们<span class="grad-text">创造</span>无限可能</h2>
          </div>
          <p class="lead">创意不该被定义。我们跨越品牌、数字与前沿科技的边界，把大胆的想象变成真实的体验。</p>
        </div>
        <div class="cap-grid">
          <article v-for="(c, i) in capabilities" :key="c.title" class="cap-card card" :style="{ animationDelay: i * 0.08 + 's' }">
            <div class="cap-icon">{{ c.icon }}</div>
            <h3 class="h3">{{ c.title }}</h3>
            <p>{{ c.desc }}</p>
            <div class="cap-tags">
              <span v-for="t in c.tags" :key="t">{{ t }}</span>
            </div>
            <div class="cap-arrow">↗</div>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ 作品 ============ -->
    <section class="section works">
      <div class="container">
        <div class="works-head">
          <span class="eyebrow">Selected works</span>
          <h2 class="h2">精选<span class="grad-text">作品</span></h2>
          <button class="more-btn" @click="go('/world')">查看全部作品 →</button>
        </div>
        <div class="works-grid">
          <article v-for="(w, i) in works" :key="w.title" class="work-card" :class="{ tall: i === 0 || i === 3 }">
            <div class="work-cover" :style="{ background: w.color }">
              <span class="work-shape"></span>
              <div class="work-overlay">
                <span class="work-type">{{ w.type }}</span>
                <h3>{{ w.title }}</h3>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ 数字 ============ -->
    <section class="section-sm stats">
      <div class="container">
        <div class="stats-inner">
          <div v-for="s in [['12','年创意沉淀'],['200','+ 合作项目'],['48','项行业奖项'],['16','位全职创作者']]" :key="s[0]" class="stat">
            <strong class="grad-text">{{ s[0] }}</strong>
            <span>{{ s[1] }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ 动态 ============ -->
    <section class="section news">
      <div class="container">
        <div class="works-head">
          <span class="eyebrow">Latest news</span>
          <h2 class="h2">工坊<span class="grad-text">动态</span></h2>
          <button class="more-btn" @click="go('/news')">更多动态 →</button>
        </div>
        <div class="news-list">
          <a v-for="n in newsPreview" :key="n.title" href="#" class="news-item" @click.prevent="go('/news')">
            <span class="news-date">{{ n.date }}</span>
            <span class="news-tag">{{ n.tag }}</span>
            <span class="news-title">{{ n.title }}</span>
            <span class="news-arrow">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ============ CTA ============ -->
    <section class="cta">
      <div class="aurora cta-glow"></div>
      <div class="container cta-inner">
        <h2 class="h2">准备好探索<span class="grad-text">光子宇宙</span>了吗？</h2>
        <p>和一群有趣的人，做一件有意义的事。</p>
        <button class="btn btn-primary" @click="go('/join')">加入我们 <span>→</span></button>
      </div>
    </section>
  </main>
</template>

<style scoped>
/* ===== HERO ===== */
.hero {
  position: relative;
  min-height: 100vh;
  padding-top: 64px;
  background: radial-gradient(ellipse 80% 60% at 50% 45%, #0e1226 0%, #06070f 55%, #030409 100%);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.hero-starfield {
  position: absolute; inset: 0;
  background-image:
    radial-gradient(1px 1px at 20% 30%, #fff, transparent),
    radial-gradient(1px 1px at 75% 20%, #fff, transparent),
    radial-gradient(1px 1px at 60% 70%, #fff, transparent),
    radial-gradient(1px 1px at 35% 80%, #fff, transparent),
    radial-gradient(1px 1px at 85% 60%, #fff, transparent),
    radial-gradient(1px 1px at 15% 65%, #fff, transparent),
    radial-gradient(1px 1px at 45% 15%, #fff, transparent),
    radial-gradient(1px 1px at 90% 35%, #fff, transparent);
  background-size: 400px 400px;
  opacity: .35;
  animation: twinkle 6s ease-in-out infinite alternate;
}
@keyframes twinkle { from { opacity: .2; } to { opacity: .5; } }
.hero .aurora { position: absolute; border-radius: 50%; filter: blur(70px); opacity: .35; }
.hero .a1 { width: 500px; height: 500px; top: 10%; left: 12%; background: #5b2a8c; }
.hero .a2 { width: 420px; height: 420px; bottom: 0; right: 10%; background: #1b4a8c; }

.hero-stage { position: relative; width: 560px; height: 560px; display: grid; place-items: center; margin-bottom: -40px; z-index: 2; }
.orbit-system { position: relative; width: 100%; height: 100%; display: grid; place-items: center; }
.orbit { position: absolute; border-radius: 50%; border: 1px solid rgba(120,150,255,.18); }
.orbit-1 { width: 460px; height: 460px; border-color: rgba(165,124,255,.28); animation: spin 26s linear infinite; border-top-color: rgba(255,95,141,.7); }
.orbit-2 { width: 380px; height: 380px; transform: rotateX(62deg) rotateZ(20deg); border-color: rgba(90,150,255,.35); animation: spinZ 18s linear infinite; }
.orbit-3 { width: 300px; height: 300px; border-style: dashed; border-color: rgba(255,255,255,.12); animation: spin 40s linear infinite reverse; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes spinZ { from { transform: rotateX(62deg) rotateZ(0); } to { transform: rotateX(62deg) rotateZ(360deg); } }
.core-glow {
  position: absolute;
  width: 230px; height: 230px; border-radius: 50%;
  background: radial-gradient(circle, rgba(165,124,255,.55) 0%, rgba(91,139,255,.18) 45%, transparent 70%);
  filter: blur(18px);
  animation: pulse 4s ease-in-out infinite;
}
@keyframes pulse { 50% { transform: scale(1.12); opacity: .8; } }
.core-star {
  position: absolute;
  font-size: 60px;
  background: var(--c-grad);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 0 24px rgba(165,124,255,.8));
  animation: float 5s ease-in-out infinite;
}
@keyframes float { 50% { transform: translateY(-10px) rotate(8deg); } }
.spark { position: absolute; width: 6px; height: 6px; border-radius: 50%; background: #fff; box-shadow: 0 0 14px 3px rgba(165,124,255,.9); }
.s1 { top: 18%; left: 30%; animation: twinkle 2s infinite alternate; }
.s2 { bottom: 24%; right: 22%; animation: twinkle 2.6s infinite alternate; }
.s3 { top: 40%; right: 14%; width: 4px; height: 4px; animation: twinkle 1.8s infinite alternate; }
.play {
  position: relative;
  width: 74px; height: 74px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,.6);
  display: grid; place-items: center;
  color: #fff;
  background: rgba(255,255,255,.06);
  backdrop-filter: blur(4px);
  transition: transform .25s, background .25s;
  z-index: 5;
}
.play::before {
  content: ''; position: absolute; inset: -12px;
  border-radius: 50%; border: 1px solid rgba(255,255,255,.15);
}
.play:hover { transform: scale(1.1); background: rgba(165,124,255,.35); }

.hero-copy { position: relative; z-index: 3; text-align: center; margin-top: 10px; }
.kicker { font-size: 12px; letter-spacing: 6px; color: var(--c-muted); margin-bottom: 18px; }
.hero-title { font-size: clamp(44px, 7vw, 88px); font-weight: 800; letter-spacing: -2px; line-height: 1.1; }
.hero-title .comma { color: var(--c-purple-light); }
.hero-sub { margin-top: 16px; font-size: clamp(13px, 2vw, 18px); letter-spacing: 6px; color: #c9cce0; font-weight: 500; }
.hero-cta { display: flex; gap: 16px; justify-content: center; margin-top: 40px; }
.hero-cta .btn { padding: 14px 30px; font-size: 15px; }

.hero-foot {
  position: absolute; bottom: 28px; left: 50%; transform: translateX(-50%);
  z-index: 3;
  display: flex; flex-direction: column; align-items: center; gap: 10px;
}
.hero-foot p { font-size: 11px; letter-spacing: 2px; color: var(--c-muted); }
.scroll-dot { width: 16px; height: 26px; border: 1px solid rgba(255,255,255,.3); border-radius: 10px; display: flex; justify-content: center; padding-top: 5px; }
.scroll-dot span { width: 2px; height: 6px; background: var(--c-purple-light); border-radius: 2px; animation: scrollDown 1.6s infinite; }
@keyframes scrollDown { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(10px); opacity: 0; } }
.scroll-line { width: 1px; height: 30px; background: linear-gradient(var(--c-muted), transparent); }

/* ===== 能力 ===== */
.capabilities { background: var(--c-bg-soft); }
.cap-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; margin-bottom: 56px; flex-wrap: wrap; }
.cap-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.cap-card { padding: 32px 28px; position: relative; overflow: hidden; transition: transform .3s, border-color .3s; animation: rise .6s both; }
@keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
.cap-card:hover { transform: translateY(-8px); border-color: rgba(165,124,255,.5); }
.cap-icon { font-size: 34px; background: var(--c-grad); -webkit-background-clip: text; background-clip: text; color: transparent; margin-bottom: 22px; }
.cap-card h3 { margin-bottom: 12px; }
.cap-card p { color: var(--c-muted); font-size: 14px; line-height: 1.8; }
.cap-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
.cap-tags span { font-size: 11px; padding: 5px 10px; border: 1px solid var(--c-line); border-radius: 20px; color: #b8bcce; }
.cap-arrow { position: absolute; top: 26px; right: 28px; color: var(--c-muted); font-size: 18px; }

/* ===== 作品 ===== */
.works-head { display: flex; align-items: flex-end; gap: 24px; margin-bottom: 48px; flex-wrap: wrap; }
.more-btn { margin-left: auto; font-size: 14px; color: var(--c-purple-light); }
.more-btn:hover { color: #fff; }
.works-grid { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 260px; gap: 20px; }
.work-card { border-radius: 16px; overflow: hidden; }
.work-card.tall { grid-row: span 2; }
.work-cover { position: relative; width: 100%; height: 100%; overflow: hidden; }
.work-shape {
  position: absolute; width: 220px; height: 220px; border-radius: 50%;
  top: 50%; left: 50%; transform: translate(-50%,-50%);
  border: 30px solid rgba(255,255,255,.12);
  transition: transform .6s;
}
.work-card:hover .work-shape { transform: translate(-50%,-50%) scale(1.15) rotate(30deg); }
.work-overlay {
  position: absolute; inset: 0;
  padding: 28px;
  display: flex; flex-direction: column; justify-content: flex-end;
  background: linear-gradient(transparent 40%, rgba(0,0,0,.6));
}
.work-type { font-size: 12px; opacity: .85; margin-bottom: 8px; }
.work-overlay h3 { font-size: 22px; font-weight: 650; }

/* ===== 数字 ===== */
.stats { background: var(--c-bg-soft); }
.stats-inner { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.stat { text-align: center; padding: 20px; border-right: 1px solid var(--c-line); }
.stat:last-child { border-right: none; }
.stat strong { display: block; font-size: 52px; font-weight: 800; line-height: 1; }
.stat span { color: var(--c-muted); font-size: 14px; }

/* ===== 动态 ===== */
.news-list { border-top: 1px solid var(--c-line); }
.news-item {
  display: grid;
  grid-template-columns: 120px 100px 1fr 40px;
  align-items: center;
  gap: 20px;
  padding: 26px 12px;
  border-bottom: 1px solid var(--c-line);
  transition: background .2s, padding .2s;
}
.news-item:hover { background: rgba(255,255,255,.03); padding-left: 24px; }
.news-date { color: var(--c-muted); font-size: 13px; }
.news-tag { font-size: 12px; padding: 4px 12px; border-radius: 20px; background: rgba(124,77,255,.15); color: var(--c-purple-light); justify-self: start; }
.news-title { font-size: 16px; }
.news-arrow { color: var(--c-muted); text-align: right; }
.news-item:hover .news-arrow { color: var(--c-purple-light); }

/* ===== CTA ===== */
.cta { position: relative; text-align: center; padding: 110px 0; overflow: hidden; background: linear-gradient(180deg, #0a0c18, #06070f); }
.cta-glow { width: 600px; height: 300px; left: 50%; top: -100px; transform: translateX(-50%); background: #6a2fa0; opacity: .3; }
.cta-inner { position: relative; z-index: 2; }
.cta-inner p { color: var(--c-muted); margin: 18px 0 32px; }

@media (max-width: 900px) {
  .hero-stage { width: 400px; height: 400px; }
  .orbit-1 { width: 340px; height: 340px; }
  .orbit-2 { width: 280px; height: 280px; }
  .orbit-3 { width: 220px; height: 220px; }
  .cap-grid, .stats-inner { grid-template-columns: repeat(2, 1fr); }
  .works-grid { grid-template-columns: repeat(2, 1fr); }
  .work-card.tall { grid-row: span 1; }
  .stat:nth-child(2) { border-right: none; }
}
@media (max-width: 600px) {
  .cap-grid, .works-grid, .stats-inner { grid-template-columns: 1fr; }
  .hero-cta { flex-direction: column; align-items: center; }
  .news-item { grid-template-columns: 1fr; gap: 8px; }
  .news-arrow { display: none; }
}
</style>
