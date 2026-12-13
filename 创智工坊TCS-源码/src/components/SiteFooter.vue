<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const groups = [
  { title: '关于我们', links: ['关于工坊', '工坊世界', '加入我们', '工坊动态'] },
  { title: '探索', links: ['创意作品', '合作案例', '工坊商店', '社区活动'] },
  { title: '支持', links: ['帮助中心', '联系我们', '隐私政策', '服务条款'] }
]
function go(path) { router.push(path) }
</script>

<template>
  <footer class="ft">
    <div class="container">
      <div class="ft-top">
        <div class="ft-brand">
          <a href="/" class="brand" @click.prevent="go('/')">
            <img src="/logo.png" alt="TCS" />
            <span>创智工坊 <i>TCS</i></span>
          </a>
          <p>以好奇心为引擎，用创意与科技<br />点亮每一个可能的宇宙。</p>
          <div class="socials">
            <a href="#" aria-label="微博">微</a>
            <a href="#" aria-label="微信">信</a>
            <a href="#" aria-label="B站">B</a>
            <a href="#" aria-label="GitHub">G</a>
          </div>
        </div>
        <div class="ft-links">
          <div v-for="g in groups" :key="g.title" class="link-col">
            <h4>{{ g.title }}</h4>
            <a v-for="l in g.links" :key="l" href="#" @click.prevent>{{ l }}</a>
          </div>
        </div>
      </div>
      <div class="ft-bottom">
        <span>© 2026 创智工坊 TCS. 保留所有权利。</span>
        <span>Made with imagination · 启程，光子宇宙</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ft {
  background: #040509;
  border-top: 1px solid var(--c-line);
  padding: 80px 0 30px;
}
.ft-top { display: flex; gap: 80px; justify-content: space-between; flex-wrap: wrap; }
.ft-brand { max-width: 320px; }
.brand { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 700; margin-bottom: 20px; }
.brand img { width: 40px; height: 40px; }
.brand i { font-style: normal; color: var(--c-purple-light); }
.ft-brand p { color: var(--c-muted); font-size: 14px; line-height: 1.9; }
.socials { display: flex; gap: 10px; margin-top: 24px; }
.socials a {
  width: 34px; height: 34px;
  border: 1px solid var(--c-line);
  border-radius: 50%;
  display: grid; place-items: center;
  font-size: 13px;
  color: var(--c-muted);
  transition: all .2s;
}
.socials a:hover { border-color: var(--c-purple); color: #fff; background: rgba(124,77,255,.15); }
.ft-links { display: flex; gap: 70px; flex-wrap: wrap; }
.link-col { display: flex; flex-direction: column; gap: 14px; }
.link-col h4 { font-size: 14px; margin-bottom: 6px; }
.link-col a { font-size: 13px; color: var(--c-muted); transition: color .2s; }
.link-col a:hover { color: #fff; }
.ft-bottom {
  margin-top: 60px;
  padding-top: 24px;
  border-top: 1px solid var(--c-line);
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
  color: #5c6072;
}
@media (max-width: 768px) {
  .ft-top { gap: 48px; }
  .ft-links { gap: 40px; }
}
</style>
