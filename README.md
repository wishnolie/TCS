# 创智工坊 TCS · 官网前端

基于 **Vue 3 + Vite** 的单页应用。包含 7 个公开页面、登录/注册，以及登录后的后台管理。零后端依赖，登录态存于浏览器 localStorage，可直接部署到任意静态托管服务。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开终端提示的地址（默认 `http://localhost:5173/`）。

生产构建：

```bash
npm run build      # 产物在 dist/
npm run preview    # 本地预览构建产物
```

## 演示账号

后台管理：`/admin`（未登录会跳转登录页）
- 登录：**任意账号 + 6 位以上密码**（例如 `admin` / `123456`，`admin` 会显示为管理员）
- 注册后自动登录并进入后台

> 说明：这是纯前端演示，登录为模拟逻辑，数据在浏览器本地，不会传到服务器。

## 目录结构

```
├── index.html
├── package.json
├── vite.config.js
├── .github/workflows/deploy.yml   # GitHub Pages 自动部署
├── public/
│   └── logo.png                    # 品牌 logo
└── src/
    ├── main.js
    ├── App.vue                     # 布局切换
    ├── router/index.js             # 路由 + 登录守卫
    ├── store/auth.js               # 登录态
    ├── styles/global.css           # 全局样式与配色变量
    ├── components/                 # 导航、页脚
    └── views/                      # 前台页面 + admin/ 后台页面
```

## 部署到 GitHub Pages（推荐，自动构建）

1. 在 GitHub 新建一个仓库（例如 `tcs-workshop`）。
2. 把本项目所有文件（**不要**上传 `node_modules` 和 `dist`）上传到仓库，提交到 `main` 或 `master` 分支。
   也可命令行操作：
   ```bash
   git init
   git add .
   git commit -m "init"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages**，把 **Build and deployment → Source** 设为 **GitHub Actions**。
4. 推送后 `.github/workflows/deploy.yml` 会自动构建并部署。等待 Actions 运行完成（绿色对勾）。
5. 访问 `https://<你的用户名>.github.io/<仓库名>/`。

项目已使用 **hash 路由 + 相对资源路径**，因此部署在仓库子路径下也能正常访问，刷新页面不会 404。

## 部署到其他平台

- **Vercel / Netlify**：导入 GitHub 仓库，构建命令 `npm run build`，输出目录 `dist`，无需额外配置。
- **自有服务器 / 宝塔 / Nginx**：执行 `npm run build`，把 `dist/` 内全部文件上传到网站根目录即可。
- **对象存储静态网站**（OSS/COS 等）：上传 `dist/` 内容，索引文档设为 `index.html`。

## 部署到 Cloudflare Pages（可选）

构建命令 `npm run build`，输出目录 `dist`。Cloudflare Pages 会自动识别 Vite 项目。

## 常见问题

- **页面空白**：确认构建成功、资源路径为相对路径（`vite.config.js` 中 `base: './'`）。
- **刷新子路由 404**：本项目用 hash 路由（地址带 `#`），理论上不会出现；若改为 history 模式，需服务端配置回退到 `index.html`。
- **修改后不生效**：本地开发保存即热更新；线上需重新构建并推送。
