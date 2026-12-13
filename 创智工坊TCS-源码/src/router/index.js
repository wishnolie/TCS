import { createRouter, createWebHashHistory } from 'vue-router'
import { authStore } from '../store/auth'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import World from '../views/World.vue'
import Join from '../views/Join.vue'
import News from '../views/News.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import AdminLayout from '../views/admin/AdminLayout.vue'
import Dashboard from '../views/admin/Dashboard.vue'
import UserManage from '../views/admin/UserManage.vue'
import ContentManage from '../views/admin/ContentManage.vue'
import SystemSet from '../views/admin/SystemSet.vue'

const routes = [
  { path: '/', name: 'Home', component: Home, meta: { layout: 'site', title: '首页' } },
  { path: '/about', name: 'About', component: About, meta: { layout: 'site', title: '关于工坊' } },
  { path: '/world', name: 'World', component: World, meta: { layout: 'site', title: '工坊世界' } },
  { path: '/join', name: 'Join', component: Join, meta: { layout: 'site', title: '加入我们' } },
  { path: '/news', name: 'News', component: News, meta: { layout: 'site', title: '工坊动态' } },
  { path: '/login', name: 'Login', component: Login, meta: { layout: 'auth', title: '登录' } },
  { path: '/register', name: 'Register', component: Register, meta: { layout: 'auth', title: '注册' } },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { layout: 'admin', title: '后台管理', requiresAuth: true },
    children: [
      { path: '', name: 'Dashboard', component: Dashboard, meta: { title: '首页' } },
      { path: 'users', name: 'UserManage', component: UserManage, meta: { title: '成员管理' } },
      { path: 'content', name: 'ContentManage', component: ContentManage, meta: { title: '内容管理' } },
      { path: 'system', name: 'SystemSet', component: SystemSet, meta: { title: '系统设置' } }
    ]
  }
]

const router = createRouter({
  // hash 模式：静态托管（GitHub Pages / Vercel / 任意静态服务器）无需服务端重写即可支持刷新子路由
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !authStore.isLogged) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }
  if ((to.name === 'Login' || to.name === 'Register') && authStore.isLogged) {
    next({ name: 'Dashboard' })
    return
  }
  document.title = (to.meta.title ? to.meta.title + ' · ' : '') + '创智工坊 TCS'
  next()
})

export default router
